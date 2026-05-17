"use client";
import React from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Box, ButtonBase, Typography } from "@mui/material";

type Props = {
  categories: string[];
  current: string;
};

export default function CategoryFilter({ categories, current }: Props) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const navigate = (cat: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (cat) {
      params.set("cat", cat);
    } else {
      params.delete("cat");
    }
    router.push(`/products?${params.toString()}`);
  };

  const items = ["All", ...categories];

  return (
    <>
      {/* Desktop sidebar */}
      <Box
        sx={{
          display: { xs: "none", md: "block" },
          width: 200,
          flexShrink: 0,
          pt: 0.5,
        }}
      >
        <Typography
          variant="overline"
          sx={{
            fontWeight: 700,
            fontSize: 10,
            letterSpacing: "0.1em",
            color: "text.secondary",
            display: "block",
            mb: 1.5,
            px: 1.5,
          }}
        >
          Category
        </Typography>
        {items.map((cat) => {
          const isActive = cat === "All" ? !current : current === cat;
          return (
            <ButtonBase
              key={cat}
              onClick={() => navigate(cat === "All" ? "" : cat)}
              sx={{
                display: "block",
                width: "100%",
                textAlign: "left",
                px: 1.5,
                py: 0.9,
                borderRadius: 1,
                mb: 0.25,
                bgcolor: isActive ? "rgba(28,79,160,0.08)" : "transparent",
                color: isActive ? "primary.main" : "text.primary",
                fontWeight: isActive ? 700 : 400,
                fontSize: 14,
                transition: "background 150ms",
                "&:hover": {
                  bgcolor: isActive
                    ? "rgba(28,79,160,0.12)"
                    : "rgba(0,0,0,0.04)",
                },
              }}
            >
              {cat}
            </ButtonBase>
          );
        })}
      </Box>

      {/* Mobile horizontal chips */}
      <Box
        sx={{
          display: { xs: "flex", md: "none" },
          overflowX: "auto",
          gap: 1,
          pb: 0.5,
          mb: 2.5,
          "&::-webkit-scrollbar": { display: "none" },
          scrollbarWidth: "none",
        }}
      >
        {items.map((cat) => {
          const isActive = cat === "All" ? !current : current === cat;
          return (
            <ButtonBase
              key={cat}
              onClick={() => navigate(cat === "All" ? "" : cat)}
              sx={{
                flexShrink: 0,
                px: 2,
                py: 0.75,
                borderRadius: 5,
                border: "1px solid",
                borderColor: isActive ? "primary.main" : "#e2e8f0",
                bgcolor: isActive ? "primary.main" : "#fff",
                color: isActive ? "#fff" : "text.primary",
                fontSize: 13,
                fontWeight: isActive ? 600 : 400,
                whiteSpace: "nowrap",
                transition: "all 150ms",
              }}
            >
              {cat}
            </ButtonBase>
          );
        })}
      </Box>
    </>
  );
}
