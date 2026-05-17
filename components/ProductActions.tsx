"use client";
import React from "react";
import { Button, Stack } from "@mui/material";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import Link from "next/link";

export default function ProductActions({ waLink }: { waLink: string }) {
  return (
    <Stack spacing={1.5}>
      <Button
        variant="contained"
        size="large"
        fullWidth
        component="a"
        href={waLink}
        target="_blank"
        rel="noreferrer"
        startIcon={<WhatsAppIcon />}
        sx={{
          bgcolor: "#25D366",
          "&:hover": { bgcolor: "#1ebe5b" },
          py: 1.5,
          fontSize: 15,
          fontWeight: 600,
        }}
      >
        Buy Now
      </Button>
      <Button
        variant="outlined"
        size="large"
        fullWidth
        component={Link}
        href="/products"
        sx={{ py: 1.5 }}
      >
        Browse More Products
      </Button>
    </Stack>
  );
}
