"use client";

import React, { useState } from "react";
import { Box, InputBase } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import { useRouter } from "next/navigation";

export default function HeroSearch({
  placeholder = "I am looking for...",
}: {
  placeholder?: string;
}) {
  const router = useRouter();
  const [query, setQuery] = useState("");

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
        mt: 0.75,
        width: "100%",
        maxWidth: { xs: "100%", sm: 580, md: 640 },
        display: "flex",
        alignItems: "center",
        gap: 1,
        px: { xs: 1.2, sm: 1.6, md: 2 },
        py: { xs: 0.6, sm: 0.75, md: 0.85 },
        borderRadius: 28,
        bgcolor: "rgba(255,255,255,0.96)",
        border: "1px solid rgba(255,255,255,0.4)",
      }}
    >
      <SearchIcon
        color="action"
        sx={{ ml: { xs: 0.25, md: 0.5 }, fontSize: { xs: 20, md: 22 } }}
      />
      <InputBase
        placeholder={placeholder}
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        sx={{
          flex: 1,
          minWidth: 0,
          fontSize: { xs: 13.5, sm: 14, md: 15 },
          fontWeight: 400,
          py: 0.25,
          "& input::placeholder": {
            opacity: 1,
            color: "rgba(15, 23, 42, 0.58)",
          },
        }}
      />
    </Box>
  );
}
