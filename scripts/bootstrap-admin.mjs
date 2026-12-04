import postgres from 'postgres';
import { createInterface } from 'node:readline/promises';
import { stdin, stdout } from 'node:process';
import { StringDecoder } from 'node:string_decoder';
import { readFile } from 'node:fs/promises';
import { hashAdminPassword } from '../app/lib/admin-password.mjs';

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

if (!process.env.DATABASE_URL) throw new Error('Set DATABASE_URL in .env.local before creating an admin.');

async function readHidden(prompt) {
  if (!stdin.isTTY || typeof stdin.setRawMode !== 'function') {
    throw new Error('Run this command in an interactive terminal so the password can be entered securely.');
  }

  stdout.write(prompt);
  const decoder = new StringDecoder('utf8');
  const previousRawMode = stdin.isRaw;
  stdin.setRawMode(true);
  stdin.resume();
  let value = '';

  return new Promise((resolve, reject) => {
    function finish(error) {
      stdin.removeListener('data', onData);
      stdin.setRawMode(previousRawMode);
      stdin.pause();
      stdout.write('\n');
      if (error) reject(error);
      else resolve(value);
    }

    function onData(buffer) {
      for (const character of decoder.write(buffer)) {
        if (character === '\u0003' || character === '\u0004') {
          finish(new Error('Admin creation cancelled.'));
          return;
        }
        if (character === '\r' || character === '\n') {
          finish();
          return;
        }
        if (character === '\u007f' || character === '\b') {
          value = Array.from(value).slice(0, -1).join('');
          continue;
        }
        if (character >= ' ') value += character;
      }
    }

    stdin.on('data', onData);
  });
}

let email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
if (!email) {
  const prompt = createInterface({ input: stdin, output: stdout });
  email = (await prompt.question('First administrator email: ')).trim().toLowerCase();
  prompt.close();
}
if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
  throw new Error('Enter a valid email address.');
}

const password = process.env.ADMIN_PASSWORD ?? await readHidden('Password (12–128 characters): ');
if (password.length < 12 || password.length > 128) {
  throw new Error('ADMIN_PASSWORD must be between 12 and 128 characters, or omit it to enter a password securely.');
}
if (!process.env.ADMIN_PASSWORD) {
  const confirmation = await readHidden('Confirm password: ');
  if (password !== confirmation) throw new Error('Passwords do not match.');
}

const sql = postgres(process.env.DATABASE_URL, { prepare: false, max: 1 });
try {
  const [existingAdmin] = await sql`
    SELECT "id" FROM "admin_users"
    WHERE "role" = 'admin' AND "is_active" = true
    LIMIT 1
  `;
  if (existingAdmin) throw new Error('An active administrator already exists; create additional accounts in the dashboard.');

  const passwordHash = await hashAdminPassword(password);
  await sql`
    INSERT INTO "admin_users" ("email", "password_hash", "role")
    VALUES (${email}, ${passwordHash}, 'admin')
  `;
  console.log(`Created the first administrator account for ${email}.`);
} finally {
  await sql.end();
}
