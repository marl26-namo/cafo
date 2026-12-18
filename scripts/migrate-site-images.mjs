import { randomUUID } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import postgres from 'postgres';

const inheritedEnvKeys = new Set(Object.keys(process.env));
for (const envFile of ['.env', '.env.local']) {
  try {
    const env = await readFile(envFile, 'utf8');
    for (const line of env.split(/\r?\n/)) {
      const match = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
      if (match && !inheritedEnvKeys.has(match[1])) process.env[match[1]] = match[2].replace(/^['"]|['"]$/g, '');
    }
  } catch (error) {
    if (error?.code !== 'ENOENT') throw error;
  }
}

if (!process.env.DATABASE_URL) throw new Error('Set DATABASE_URL in .env.local before migrating site images.');

const maxImageSize = 4 * 1024 * 1024;
const builtIns = new Map([
  ['/school.jpg', { id: '00000000-0000-4000-8000-000000000001', file: 'school.jpg' }],
  ['/protection.jpg', { id: '00000000-0000-4000-8000-000000000002', file: 'protection.jpg' }],
  ['/work-photo', { id: '00000000-0000-4000-8000-000000000003', url: 'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9' }],
]);
const legacyImageKeys = new Map([
  ['hero', '/school.jpg'],
  ['community', '/school.jpg'],
  ['school', '/school.jpg'],
  ['child', '/work-photo'],
  ['protection', '/protection.jpg'],
]);
const databaseImagePattern = /^\/api\/uploads\/([0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12})$/i;
const allowedTypes = new Set(['image/jpeg', 'image/png', 'image/webp', 'image/gif']);

function matchesImageType(data, mimeType) {
  if (mimeType === 'image/jpeg') return data[0] === 0xff && data[1] === 0xd8 && data[2] === 0xff;
  if (mimeType === 'image/png') return data.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]));
  if (mimeType === 'image/gif') return /^GIF8[79]a$/.test(data.subarray(0, 6).toString('ascii'));
  if (mimeType === 'image/webp') return data.subarray(0, 4).toString('ascii') === 'RIFF' && data.subarray(8, 12).toString('ascii') === 'WEBP';
  return false;
}

function databaseImageUrl(id) {
  return `/api/uploads/${id}`;
}

async function downloadImage(url) {
  const remoteUrl = new URL(url);
  if (remoteUrl.protocol !== 'https:' || remoteUrl.hostname !== 'images.unsplash.com') {
    throw new Error('Only the built-in Unsplash photo source can be imported.');
  }
  remoteUrl.searchParams.set('fit', 'crop');
  remoteUrl.searchParams.set('w', '1600');
  remoteUrl.searchParams.set('q', '80');
  remoteUrl.searchParams.set('fm', 'jpg');
  const response = await fetch(remoteUrl, { redirect: 'error' });
  if (!response.ok) throw new Error(`Unable to download a built-in photo (HTTP ${response.status}).`);
  const mimeType = response.headers.get('content-type')?.split(';')[0]?.toLowerCase() ?? '';
  const data = Buffer.from(await response.arrayBuffer());
  if (!allowedTypes.has(mimeType) || data.length === 0 || data.length > maxImageSize || !matchesImageType(data, mimeType)) {
    throw new Error('A built-in photo could not be safely imported into the database.');
  }
  return { mimeType, data };
}

const sql = postgres(process.env.DATABASE_URL, { prepare: false, max: 1 });
try {
  const builtInData = [];
  for (const [url, asset] of builtIns) {
    const image = asset.file
      ? { mimeType: 'image/jpeg', data: await readFile(new URL(`../public${url}`, import.meta.url)) }
      : await downloadImage(asset.url);
    if (image.data.length === 0 || image.data.length > maxImageSize || !matchesImageType(image.data, image.mimeType)) {
      throw new Error(`Built-in image ${asset.file ?? 'for Our work'} is invalid or exceeds 4 MB.`);
    }
    builtInData.push({ id: asset.id, ...image });
  }

  const rows = await sql`SELECT "key", "value" FROM "site_content"`;
  const remoteAssets = new Map();
  const imageUrls = new Map();
  const imageValues = new Set();

  function collectImages(value) {
    if (Array.isArray(value)) {
      value.forEach(collectImages);
    } else if (value && typeof value === 'object') {
      for (const [key, child] of Object.entries(value)) {
        if (key === 'image' && typeof child === 'string' && child) imageValues.add(child);
        else collectImages(child);
      }
    }
  }
  rows.forEach(row => collectImages(row.value));

  for (const value of imageValues) {
    const builtIn = builtIns.get(legacyImageKeys.get(value) ?? value);
    if (builtIn) {
      imageUrls.set(value, databaseImageUrl(builtIn.id));
      continue;
    }

    let existingUrl = value;
    if (!value.startsWith('/')) {
      try {
        existingUrl = new URL(value).pathname;
      } catch {
        existingUrl = value;
      }
    }
    const existingPath = existingUrl.match(databaseImagePattern)?.[0];
    if (existingPath) {
      imageUrls.set(value, existingPath);
      continue;
    }

    const existingBuiltIn = builtIns.get(legacyImageKeys.get(value) ?? value);
    if (existingBuiltIn) {
      imageUrls.set(value, databaseImageUrl(existingBuiltIn.id));
      continue;
    }

    let remoteUrl;
    try {
      remoteUrl = new URL(value);
    } catch {
      throw new Error('An existing content image is not a supported database image, built-in photo, or Unsplash URL.');
    }
    if (remoteUrl.protocol !== 'https:' || remoteUrl.hostname !== 'images.unsplash.com') {
      throw new Error('An existing content image uses an unsupported external source. Replace it with an uploaded image, then rerun the migration.');
    }

    const { mimeType, data } = await downloadImage(value);
    const id = randomUUID();
    remoteAssets.set(id, { mimeType, data });
    imageUrls.set(value, databaseImageUrl(id));
  }

  const convertedRows = rows.map(row => ({ ...row, value: replaceImages(row.value) }));
  const programsRow = convertedRows.find(row => row.key === 'programs');
  const workRow = convertedRows.find(row => row.key === 'work');
  let workImageWasChanged = false;
  const defaultProgramImages = [
    databaseImageUrl(builtIns.get('/school.jpg').id),
    databaseImageUrl(builtIns.get('/protection.jpg').id),
  ];
  const programImages = new Set(programsRow && Array.isArray(programsRow.value)
    ? programsRow.value.map(program => program?.image).filter(image => typeof image === 'string' && image)
    : defaultProgramImages);
  let workImageIsDistinct = !programImages.has(databaseImageUrl(builtIns.get('/work-photo').id));
  if (workRow && workRow.value && typeof workRow.value === 'object') {
    if (programImages.has(workRow.value.image)) {
      const distinctDefault = [...builtIns.values()].find(asset => !programImages.has(databaseImageUrl(asset.id)));
      if (!distinctDefault) throw new Error('The saved program images use all built-in photos. Upload a separate Our work image in the dashboard before migrating.');
      workRow.value = { ...workRow.value, image: databaseImageUrl(distinctDefault.id) };
      workImageWasChanged = true;
    }
    workImageIsDistinct = !programImages.has(workRow.value.image);
  }

  function replaceImages(value) {
    if (Array.isArray(value)) return value.map(replaceImages);
    if (!value || typeof value !== 'object') return value;
    return Object.fromEntries(Object.entries(value).map(([key, child]) => [
      key,
      key === 'image' && typeof child === 'string' && imageUrls.has(child)
        ? imageUrls.get(child)
        : replaceImages(child),
    ]));
  }

  await sql.begin(async transaction => {
    for (const image of builtInData) {
      await transaction`
        INSERT INTO "site_images" ("id", "mime_type", "data")
        VALUES (${image.id}, ${image.mimeType}, ${image.data})
        ON CONFLICT ("id") DO NOTHING
      `;
    }
    for (const [id, image] of remoteAssets) {
      await transaction`
        INSERT INTO "site_images" ("id", "mime_type", "data")
        VALUES (${id}, ${image.mimeType}, ${image.data})
      `;
    }
    for (const row of convertedRows) {
      const original = rows.find(item => item.key === row.key);
      if (JSON.stringify(row.value) === JSON.stringify(original.value)) continue;
      await transaction`
        UPDATE "site_content"
        SET "value" = ${JSON.stringify(row.value)}::jsonb, "updated_at" = now()
        WHERE "key" = ${row.key}
      `;
    }
  });

  const referencedIds = new Set([...imageUrls.values()].flatMap(url => url.match(databaseImagePattern)?.[1] ?? []));
  if (workImageWasChanged) referencedIds.add(builtIns.get('/work-photo').id);
  for (const id of referencedIds) {
    const [image] = await sql`SELECT "id" FROM "site_images" WHERE "id" = ${id}::uuid`;
    if (!image) throw new Error('A public content image points to a missing database image. Re-upload it from the dashboard.');
  }

  const migratedCount = [...imageUrls].filter(([source, destination]) => source !== destination).length;
  console.log(`Database image migration complete. Seeded ${builtInData.length} built-in images, converted ${migratedCount} references, ${workImageIsDistinct ? 'Our work image is distinct from program images' : 'Our work image could not be checked against program images'}, and verified ${referencedIds.size} database image records.`);
} finally {
  await sql.end();
}
