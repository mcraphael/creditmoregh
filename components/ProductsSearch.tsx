"use client";
import React, { useState } from "react";
import { Box, InputBase } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import { useRouter } from "next/navigation";

export default function ProductsSearch({
  initialQuery = "",
}: {
  initialQuery?: string;
}) {
  const router = useRouter();
  const [query, setQuery] = useState(initialQuery);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      router.push(`/products?q=${encodeURIComponent(query.trim())}`);
    } else {
      router.push("/products");
    }
  };

  return (
    <Box
      component="form"
      onSubmit={handleSubmit}
      sx={{
        display: "flex",
        alignItems: "center",
        width: "100%",
        maxWidth: 480,
        border: "1px solid",
        borderColor: "divider",
        borderRadius: 1.5,
        bgcolor: "#fff",
        overflow: "hidden",
      }}
    >
      <SearchIcon
        sx={{ ml: 1.5, color: "text.secondary", fontSize: 19, flexShrink: 0 }}
      />
      <InputBase
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search products..."
        sx={{ flex: 1, px: 1.5, py: 1.15, fontSize: 14 }}
      />
      <Box
        component="button"
        type="submit"
        sx={{
          border: "none",
          borderLeft: "1px solid",
          borderColor: "divider",
          bgcolor: "primary.main",
          color: "#fff",
          px: 2.5,
          py: "10px",
          cursor: "pointer",
          fontSize: 13,
          fontWeight: 600,
          "&:hover": { bgcolor: "primary.dark" },
          flexShrink: 0,
        }}
      >
        Search
      </Box>
    </Box>
  );
}
