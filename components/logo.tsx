import Image from "next/image";
import { cn } from "@/lib/utils";

const files = {
  horizontal: { name: "logo-horizontal", width: 423, height: 62 },
  completa: { name: "logo-completa", width: 464, height: 254 },
};

export function Logo({
  variant,
  className,
}: {
  variant: keyof typeof files;
  className?: string;
}) {
  const { name, width, height } = files[variant];
  return (
    <>
      <Image src={`/images/${name}.png`} alt="Bora Maricá" width={width} height={height} className={cn(className, "dark:hidden")} />
      <Image src={`/images/${name}-escura.png`} alt="Bora Maricá" width={width} height={height} className={cn(className, "hidden dark:block")} />
    </>
  );
}
