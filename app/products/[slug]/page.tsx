import React from "react";
import {
  Box,
  Container,
  Divider,
  Grid,
  Stack,
  Typography,
} from "@mui/material";
import { demoProducts } from "../../../data/products";
import Link from "next/link";
import SmartImage from "../../../components/SmartImage";
import ProductActions from "../../../components/ProductActions";

type Props = { params: { slug: string } };

export default function ProductPage({ params }: Props) {
  const product = demoProducts.find((p) => p.slug === params.slug);

  if (!product) {
    return (
      <Container maxWidth="lg" sx={{ py: 8, textAlign: "center" }}>
        <Typography variant="h5" sx={{ mb: 3, fontWeight: 400 }}>
          Product not found
        </Typography>
        <Typography
          component={Link}
          href="/products"
          sx={{
            color: "primary.main",
            textDecoration: "none",
            fontWeight: 600,
          }}
        >
          ← Back to all products
        </Typography>
      </Container>
    );
  }

  const monthlyEstimate = Math.ceil(product.priceGhs / 3);
  const depositEstimate = Math.ceil(product.priceGhs * 0.25);

  const waLink = `https://wa.me/233240091550?text=${encodeURIComponent(
    `Hi CreditMoreGH! \ud83d\udc4b\n\nI would like to purchase the following on credit:\n\n\ud83d\uded2 *Product:* ${product.name}\n\ud83d\udcb0 *Full Price:* GHS ${product.priceGhs.toLocaleString()}\n\ud83d\udcc5 *Monthly Instalment:* GHS ${monthlyEstimate}/month (over 3 months)\n\ud83d\udcb3 *Initial Deposit (est.):* GHS ${depositEstimate}\n\nPlease guide me through the next steps to confirm my order. Thank you!`,
  )}`;

  return (
    <Box sx={{ bgcolor: "#fafbff", minHeight: "100vh" }}>
      <Container maxWidth="lg" sx={{ py: { xs: 4, md: 6 } }}>
        {/* Breadcrumb */}
        <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 4 }}>
          <Typography
            component={Link}
            href="/"
            variant="body2"
            sx={{
              color: "text.secondary",
              textDecoration: "none",
              "&:hover": { color: "primary.main" },
            }}
          >
            Home
          </Typography>
          <Typography variant="body2" color="text.disabled">
            /
          </Typography>
          <Typography
            component={Link}
            href="/products"
            variant="body2"
            sx={{
              color: "text.secondary",
              textDecoration: "none",
              "&:hover": { color: "primary.main" },
            }}
          >
            Products
          </Typography>
          <Typography variant="body2" color="text.disabled">
            /
          </Typography>
          <Typography
            variant="body2"
            color="text.primary"
            noWrap
            sx={{ maxWidth: { xs: 120, sm: 260 } }}
          >
            {product.name}
          </Typography>
        </Stack>

        <Grid container spacing={{ xs: 3, md: 6 }} alignItems="flex-start">
          {/* Image */}
          <Grid item xs={12} md={6}>
            <Box
              sx={{
                borderRadius: 2,
                border: "1px solid #e8ecf4",
                aspectRatio: "1 / 1",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                p: 2,
                overflow: "hidden",
              }}
            >
              <SmartImage
                src={product.images[0] || "/images/placeholder.jpg"}
                alt={product.name}
                fallbackLabel={product.name}
                sx={{ width: "100%", height: "100%", objectFit: "contain" }}
              />
            </Box>
          </Grid>

          {/* Details */}
          <Grid item xs={12} md={6}>
            <Box sx={{ position: { md: "sticky" }, top: 24 }}>
              {product.category && (
                <Typography
                  variant="overline"
                  sx={{
                    color: "primary.main",
                    fontWeight: 600,
                    letterSpacing: "0.1em",
                  }}
                >
                  {product.category}
                </Typography>
              )}
              <Typography
                variant="h4"
                sx={{
                  fontWeight: 700,
                  mt: 0.5,
                  mb: 1.5,
                  lineHeight: 1.25,
                  fontSize: { xs: 22, md: 28 },
                }}
              >
                {product.name}
              </Typography>
              <Typography
                color="text.secondary"
                sx={{ lineHeight: 1.85, mb: 3, fontSize: 15 }}
              >
                {product.description}
              </Typography>

              {/* Price box */}
              <Box
                sx={{
                  p: { xs: 2, md: 2.5 },
                  borderRadius: 2,
                  bgcolor: "rgba(46,107,214,0.05)",
                  border: "1px solid rgba(46,107,214,0.12)",
                  mb: 3,
                }}
              >
                <Typography
                  sx={{
                    fontWeight: 800,
                    fontSize: { xs: 28, md: 32 },
                    color: "primary.main",
                    lineHeight: 1,
                    mb: 0.5,
                  }}
                >
                  GHS {product.priceGhs.toLocaleString()}
                </Typography>
                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ mb: 2 }}
                >
                  or pay GHS {monthlyEstimate}/month over 3 months
                </Typography>
                <Divider sx={{ mb: 2 }} />
                <Stack spacing={1.2}>
                  <Stack direction="row" justifyContent="space-between">
                    <Typography variant="body2" color="text.secondary">
                      Estimated deposit
                    </Typography>
                    <Typography variant="body2" sx={{ fontWeight: 700 }}>
                      GHS {depositEstimate.toLocaleString()}
                    </Typography>
                  </Stack>
                  <Stack direction="row" justifyContent="space-between">
                    <Typography variant="body2" color="text.secondary">
                      Monthly repayment
                    </Typography>
                    <Typography variant="body2" sx={{ fontWeight: 700 }}>
                      GHS {monthlyEstimate.toLocaleString()}
                    </Typography>
                  </Stack>
                  <Stack direction="row" justifyContent="space-between">
                    <Typography variant="body2" color="text.secondary">
                      Plan duration
                    </Typography>
                    <Typography variant="body2" sx={{ fontWeight: 700 }}>
                      Flexible
                    </Typography>
                  </Stack>
                </Stack>
              </Box>

              <ProductActions waLink={waLink} />
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
