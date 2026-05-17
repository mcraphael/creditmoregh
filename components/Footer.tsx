import React from "react";
import { Box, Container, Stack, Typography } from "@mui/material";
import Link from "next/link";

const navLinks = [
  { label: "Browse Products", href: "/products" },
  { label: "How It Works", href: "/#how-it-works" },
  {
    label: "WhatsApp Us",
    href: "https://wa.me/233240091550?text=Hi%20CreditMoreGH!%20I%20would%20like%20to%20shop%20on%20credit.",
    external: true,
  },
];

export default function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        color: "white",
        background: "linear-gradient(180deg, #0C1C3A 0%, #071326 100%)",
      }}
    >
      <Container maxWidth="lg" sx={{ py: { xs: 5, md: 7 } }}>
        {/* Top row */}
        <Stack
          direction={{ xs: "column", sm: "row" }}
          justifyContent="space-between"
          alignItems={{ xs: "flex-start", sm: "center" }}
          spacing={{ xs: 3, sm: 0 }}
          sx={{ mb: 4 }}
        >
          {/* Brand */}
          <Box>
            <Typography
              variant="h6"
              sx={{ fontWeight: 800, color: "white", lineHeight: 1.1, mb: 0.5 }}
            >
              CreditMoreGH
            </Typography>
            <Typography
              variant="body2"
              sx={{ color: "rgba(255,255,255,0.55)", maxWidth: 300 }}
            >
              Buy the things you need today. Pay in flexible instalments.
            </Typography>
          </Box>

          {/* Nav links */}
          <Stack
            direction={{ xs: "column", sm: "row" }}
            spacing={{ xs: 1.5, sm: 3 }}
            alignItems={{ xs: "flex-start", sm: "center" }}
          >
            {navLinks.map(({ label, href, external }) => (
              <Typography
                key={label}
                component={external ? "a" : Link}
                href={href}
                {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
                sx={{
                  color: "rgba(255,255,255,0.72)",
                  textDecoration: "none",
                  fontSize: 14,
                  "&:hover": { color: "white" },
                  transition: "color 150ms",
                }}
              >
                {label}
              </Typography>
            ))}
          </Stack>
        </Stack>

        {/* Divider */}
        <Box sx={{ borderTop: "1px solid rgba(255,255,255,0.1)", pt: 3 }}>
          <Stack
            direction={{ xs: "column", sm: "row" }}
            justifyContent="space-between"
            alignItems={{ xs: "flex-start", sm: "center" }}
            spacing={1}
          >
            <Typography
              variant="body2"
              sx={{ color: "rgba(255,255,255,0.45)", fontSize: 13 }}
            >
              © {new Date().getFullYear()} CreditMoreGH. All rights reserved.
            </Typography>
            <Typography
              component="a"
              href="tel:+233240091550"
              variant="body2"
              sx={{
                color: "rgba(255,255,255,0.45)",
                fontSize: 13,
                textDecoration: "none",
                "&:hover": { color: "rgba(255,255,255,0.8)" },
              }}
            >
              +233 24 009 1550
            </Typography>
          </Stack>
        </Box>
      </Container>
    </Box>
  );
}
