"use client";

import React from "react";
import {
  AppBar,
  Box,
  Button,
  Container,
  IconButton,
  Stack,
  Toolbar,
  Tooltip,
  Typography,
} from "@mui/material";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import Link from "next/link";

export default function Header() {
  return (
    <>
      <AppBar
        position="static"
        color="transparent"
        elevation={0}
        sx={{
          backdropFilter: "blur(18px)",
          bgcolor: "rgba(255,255,255,0.82)",
          borderBottom: 1,
          borderColor: "divider",
        }}
      >
        <Container maxWidth="xl">
          <Toolbar
            disableGutters
            sx={{ minHeight: { xs: 56, md: 68 }, gap: 2, px: { xs: 1, md: 2 } }}
          >
            <Box sx={{ flex: 1 }}>
              <Link href="/" style={{ textDecoration: "none" }}>
                <Typography
                  variant="h6"
                  sx={{
                    fontWeight: 800,
                    color: "primary.main",
                    lineHeight: 1.1,
                  }}
                >
                  CreditMoreGH
                </Typography>
              </Link>
            </Box>

            <Stack
              direction="row"
              spacing={1}
              alignItems="center"
              sx={{ ml: "auto" }}
            >
              {/* Mobile: icon-only WhatsApp */}
              <Tooltip title="Chat on WhatsApp">
                <IconButton
                  component="a"
                  href="https://wa.me/233240091550?text=Hi%20CreditMoreGH%2C%20I%20want%20to%20shop%20on%20credit."
                  sx={{ display: { xs: "flex", sm: "none" }, color: "#25D366" }}
                  size="small"
                >
                  <WhatsAppIcon fontSize="small" />
                </IconButton>
              </Tooltip>
              {/* Tablet+ full button */}
              <Button
                variant="outlined"
                color="success"
                startIcon={<WhatsAppIcon />}
                href="https://wa.me/233240091550?text=Hi%20CreditMoreGH%2C%20I%20want%20to%20shop%20on%20credit."
                sx={{ display: { xs: "none", sm: "inline-flex" }, px: 2 }}
                size="small"
              >
                WhatsApp Us
              </Button>
              <Button
                variant="contained"
                component={Link}
                href="/products"
                size="small"
                sx={{
                  display: { xs: "none", sm: "inline-flex" },
                  px: { xs: 1.2, sm: 2 },
                }}
              >
                Shop Now
              </Button>
            </Stack>
          </Toolbar>
        </Container>
      </AppBar>
    </>
  );
}
