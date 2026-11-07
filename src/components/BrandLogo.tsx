import Image from "next/image";

export function BrandLogo({ preload = false }: { preload?: boolean }) {
  return <Image className="brand-logo" src="/brand/jio-marketing-logo-transparent.png" alt="JIO Marketing — Digital Marketing Services" width={1678} height={937} sizes="174px" preload={preload} />;
}
