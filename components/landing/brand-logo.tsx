import Link from "next/link";

import { oricrewBrandMarkSvgPath } from "@/lib/landing/constants";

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
      {/* SVG mark: avoid next/image SVG loader config for a small inline logo */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        alt=""
        aria-hidden
        className={markClassName}
        height={38}
        src={oricrewBrandMarkSvgPath}
        width={38}
      />
      <span className={wordmarkClassName}>{wordmark}</span>
    </Link>
  );
}
