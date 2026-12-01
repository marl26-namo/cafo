import Image from "next/image";

export default function LogoMark({ className = "h-12 w-12" }: { className?: string }) {
  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center rounded-full bg-white ${className}`}
    >
      <Image
        src="/logo.png"
        alt=""
        width={997}
        height={799}
        className="h-10 w-10 object-contain"
      />
    </span>
  );
}
