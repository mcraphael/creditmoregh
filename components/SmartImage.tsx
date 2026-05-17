"use client";

import * as React from "react";
import { Box } from "@mui/material";
import type { SxProps, Theme } from "@mui/material/styles";

type SmartImageProps = {
  src: string;
  alt: string;
  fallbackLabel?: string;
  sx?: SxProps<Theme>;
};

function buildFallbackImage(label: string) {
  const safeLabel = label.slice(0, 28);
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 900">
      <defs>
        <linearGradient id="bg" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0%" stop-color="#0B3D91" />
          <stop offset="100%" stop-color="#6E9BFF" />
        </linearGradient>
      </defs>
      <rect width="1200" height="900" fill="url(#bg)" rx="28" />
      <circle cx="980" cy="120" r="120" fill="rgba(255,255,255,0.12)" />
      <circle cx="150" cy="760" r="180" fill="rgba(255,255,255,0.08)" />
      <rect x="160" y="170" width="880" height="560" rx="36" fill="rgba(255,255,255,0.10)" stroke="rgba(255,255,255,0.3)" />
      <rect x="250" y="270" width="700" height="280" rx="24" fill="rgba(255,255,255,0.14)" />
      <text x="600" y="405" text-anchor="middle" font-size="72" font-family="Arial, sans-serif" font-weight="700" fill="#ffffff">CreditMoreGH</text>
      <text x="600" y="500" text-anchor="middle" font-size="42" font-family="Arial, sans-serif" fill="#EAF1FF">${safeLabel}</text>
    </svg>
  `;

  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

export default function SmartImage({
  src,
  alt,
  fallbackLabel,
  sx,
}: SmartImageProps) {
  const fallbackSrc = React.useMemo(
    () => buildFallbackImage(fallbackLabel || alt),
    [alt, fallbackLabel],
  );
  const [imageSrc, setImageSrc] = React.useState(src || fallbackSrc);

  React.useEffect(() => {
    setImageSrc(src || fallbackSrc);
  }, [src, fallbackSrc]);

  return (
    <Box
      component="img"
      src={imageSrc}
      alt={alt}
      loading="lazy"
      onError={() => setImageSrc(fallbackSrc)}
      sx={sx}
    />
  );
}
