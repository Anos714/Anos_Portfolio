import Image from "next/image";
import { getTech } from "@/data/tech";

export function TechIcon({
  name,
  className = "size-4",
}: {
  name: string;
  className?: string;
}) {
  const tech = getTech(name);
  return (
    <Image
      src={tech.icon}
      alt={tech.name}
      title={tech.name}
      width={16}
      height={16}
      unoptimized
      className={`${className} dark:invert`}
    />
  );
}
