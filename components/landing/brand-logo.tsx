import Image from "next/image";
import Link from "next/link";

import { oricrewBrandMarkPath } from "@/lib/landing/constants";

type BrandLogoProps = {
  wordmark: string;
  logoAlt: string;
  href: string;
  className?: string;
  markClassName?: string;
  wordmarkClassName?: string;
};

export function BrandLogo({
  wordmark,
  logoAlt,
  href,
  className = "inline-flex items-center gap-2.5 font-extrabold tracking-tight text-brand-on-navy",
  markClassName = "size-9 shrink-0",
  wordmarkClassName = "text-xl",
}: BrandLogoProps) {
  return (
    <Link aria-label={logoAlt} className={className} href={href}>
      <Image
        alt=""
        aria-hidden
        className={markClassName}
        height={38}
        src={oricrewBrandMarkPath}
        width={38}
      />
      <span className={wordmarkClassName}>{wordmark}</span>
    </Link>
  );
}
