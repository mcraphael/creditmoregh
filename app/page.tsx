import React from "react";
import { Box, Container, Grid, Stack, Typography } from "@mui/material";
import HeroSearch from "../components/HeroSearch";
import ProductCard from "../components/ProductCard";
import HowItWorks from "../components/HowItWorks";
import { demoProducts } from "../data/products";

export default function HomePage() {
  return (
    <Box>
      <Box
        sx={{
          background:
            "linear-gradient(135deg, #1C4FA0 0%, #2E6BD6 55%, #4F8EF7 100%)",
          borderBottom: "none",
          position: "relative",
          overflow: "hidden",
          borderBottomLeftRadius: { xs: 14, md: 18 },
          borderBottomRightRadius: { xs: 14, md: 18 },
        }}
      >
        {/* Large faint ring — top right */}
        <Box
          sx={{
            position: "absolute",
            top: { xs: -60, md: -80 },
            right: { xs: -60, md: -40 },
            width: { xs: 220, md: 320 },
            height: { xs: 220, md: 320 },
            borderRadius: "50%",
            border: "40px solid rgba(255,255,255,0.07)",
            pointerEvents: "none",
          }}
        />
        {/* Medium ring — bottom left */}
        <Box
          sx={{
            position: "absolute",
            bottom: { xs: -70, md: -90 },
            left: { xs: -50, md: -30 },
            width: { xs: 180, md: 260 },
            height: { xs: 180, md: 260 },
            borderRadius: "50%",
            border: "30px solid rgba(255,255,255,0.06)",
            pointerEvents: "none",
          }}
        />
        {/* Small solid dot — top left area */}
        <Box
          sx={{
            position: "absolute",
            top: { xs: 24, md: 36 },
            left: { xs: "18%", md: "14%" },
            width: { xs: 10, md: 14 },
            height: { xs: 10, md: 14 },
            borderRadius: "50%",
            bgcolor: "rgba(255,255,255,0.18)",
            pointerEvents: "none",
          }}
        />
        {/* Small solid dot — bottom right area */}
        <Box
          sx={{
            position: "absolute",
            bottom: { xs: 20, md: 28 },
            right: { xs: "20%", md: "18%" },
            width: { xs: 8, md: 10 },
            height: { xs: 8, md: 10 },
            borderRadius: "50%",
            bgcolor: "rgba(255,255,255,0.14)",
            pointerEvents: "none",
          }}
        />
        {/* Thin diagonal line accent */}
        <Box
          sx={{
            position: "absolute",
            top: 0,
            right: { xs: "28%", md: "32%" },
            width: 1,
            height: "100%",
            background:
              "linear-gradient(180deg, transparent 0%, rgba(255,255,255,0.10) 40%, rgba(255,255,255,0.10) 60%, transparent 100%)",
            pointerEvents: "none",
          }}
        />
        <Container
          maxWidth="lg"
          sx={{ py: { xs: 4, md: 5 }, position: "relative" }}
        >
          <Stack
            spacing={{ xs: 1.5, md: 2 }}
            alignItems="center"
            sx={{
              maxWidth: 700,
              mx: "auto",
              textAlign: "center",
              px: { xs: 2, md: 0 },
            }}
          >
            <Typography
              variant="h1"
              component="h1"
              sx={{
                fontSize: { xs: 24, sm: 30, md: 38 },
                lineHeight: { xs: 1.28, md: 1.2 },
                letterSpacing: "-0.015em",
                maxWidth: 680,
                fontWeight: 500,
                color: "#FFFFFF",
              }}
            >
              Buy on credit with
              <br />
              flexible payments, no hidden fees.
            </Typography>

            <HeroSearch />
          </Stack>
        </Container>
      </Box>

      <Box
        id="products"
        sx={{ py: { xs: 6, md: 8 }, bgcolor: "rgba(11,61,145,0.03)" }}
      >
        <Container maxWidth="lg">
          <Box sx={{ mb: { xs: 3, md: 4 }, textAlign: "center" }}>
            <Stack
              direction="row"
              spacing={1}
              alignItems="center"
              justifyContent="center"
              sx={{ mb: 1 }}
            >
              <Box
                sx={{
                  width: { xs: 28, md: 36 },
                  height: 2,
                  borderRadius: 2,
                  background:
                    "linear-gradient(90deg, rgba(46,107,214,0.15) 0%, #2E6BD6 100%)",
                }}
              />
              <Box
                sx={{
                  width: 8,
                  height: 8,
                  borderRadius: "50%",
                  bgcolor: "#2E6BD6",
                  boxShadow: "0 0 0 6px rgba(46,107,214,0.12)",
                }}
              />
              <Box
                sx={{
                  width: { xs: 28, md: 36 },
                  height: 2,
                  borderRadius: 2,
                  background:
                    "linear-gradient(90deg, #2E6BD6 0%, rgba(46,107,214,0.15) 100%)",
                }}
              />
            </Stack>
            <Typography
              variant="h2"
              sx={{
                fontWeight: 300,
                fontSize: { xs: 18, sm: 20, md: 24 },
                lineHeight: 1.2,
                letterSpacing: "0.04em",
                textTransform: "uppercase",
                color: "text.secondary",
              }}
            >
              Trending Sales
            </Typography>
          </Box>

          <Grid container spacing={{ xs: 1.5, md: 3 }}>
            {demoProducts.slice(0, 8).map((product, index) => (
              <Grid
                item
                xs={6}
                md={3}
                key={product.id}
                sx={index >= 6 ? { display: { xs: "none", md: "block" } } : {}}
              >
                <ProductCard product={product} />
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      <HowItWorks />
    </Box>
  );
}
