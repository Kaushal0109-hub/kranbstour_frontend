"use client";

import { cn } from "@/lib/utils";
import { useSiteContent } from "./SiteContent";

export function Logo({ className, imgClassName, plate = false }) {
  const { settings } = useSiteContent();
  const src =
    (plate && (settings?.footerLogo || settings?.logo || settings?.websiteLogo)) ||
    settings?.logo ||
    settings?.websiteLogo ||
    "/kranbstour-logo.png";

  return (
    <span className={cn("inline-flex items-center", plate && "logo-plate px-5 py-2", className)}>
      <img
        src={src}
        alt="KranbsTour — Agra, Delhi, Jaipur"
        width={1332}
        height={484}
        className={cn("h-11 w-auto", imgClassName)}
      />
    </span>
  );
}
