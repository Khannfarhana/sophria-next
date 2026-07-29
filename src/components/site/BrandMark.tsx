import type { CSSProperties } from "react";
import { SITE } from "@/lib/site-config";

/**
 * The SophRia brand mark: the SR monogram in place of the "SophRia" text
 * (client, 28 Jul), with "Limousine Services" alongside when `full`.
 *
 * The monogram asset is an alpha-mask PNG (transparent background, opaque
 * glyphs) painted via CSS mask with `currentColor`, so it inherits whatever
 * text colour its context sets — white on the dark navbar, foreground once
 * scrolled onto a light page — including the colour transitions, with a single
 * asset and no per-context variants. Both prefixed and unprefixed mask
 * properties are set; older iOS Safari only honours -webkit-mask.
 *
 * `full` renders the complete name. The developer's concern on the call was
 * that it's too long for the navbar, which is fair at small widths — so the
 * "Limousine Services" half is hidden below `sm` there rather than dropped.
 */

/** 722×349 px source — keep the rendered box on the same ~2.07:1 ratio. */
const MONOGRAM_MASK: CSSProperties = {
  maskImage: "url(/brand/sr-monogram.png)",
  WebkitMaskImage: "url(/brand/sr-monogram.png)",
  maskSize: "contain",
  WebkitMaskSize: "contain",
  maskRepeat: "no-repeat",
  WebkitMaskRepeat: "no-repeat",
  maskPosition: "center",
  WebkitMaskPosition: "center",
};
export function BrandMark({
  full = false,
  className = "",
  subClassName = "",
}: {
  /** Show "Limousine Services" alongside the mark. */
  full?: boolean;
  className?: string;
  /** Extra classes for the "Limousine Services" half (e.g. responsive hiding). */
  subClassName?: string;
}) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <span aria-hidden className="inline-block h-[1.1em] w-[2.28em] bg-current" style={MONOGRAM_MASK} />
      <span className="sr-only">{SITE.name}</span>
      {full && (
        <span className={`font-display font-semibold tracking-wide ${subClassName}`}>
          Limousine Services
        </span>
      )}
    </span>
  );
}
