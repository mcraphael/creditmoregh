"use client";
import React from "react";
import {
  Card,
  CardContent,
  Typography,
  CardActions,
  Button,
  Box,
} from "@mui/material";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import Link from "next/link";
import SmartImage from "./SmartImage";

type Product = {
  id: string;
  name: string;
  slug: string;
  description: string;
  priceGhs: number;
  images: string[];
  category?: string;
  stock?: number;
};

export default function ProductCard({ product }: { product: Product }) {
  const monthlyEstimate = Math.ceil(product.priceGhs / 3);
  const waLink = `https://wa.me/233240091550?text=${encodeURIComponent(
    `Hi CreditMoreGH! 👋\n\nI would like to purchase the following on credit:\n\n🛒 *Product:* ${product.name}\n💰 *Price:* GHS ${product.priceGhs}\n📅 *Monthly Instalment:* GHS ${monthlyEstimate}/month (spread over 3 months)\n\nPlease guide me through the next steps to confirm my order. Thank you!`,
  )}`;

  return (
    <Card
      sx={{
        borderRadius: 1,
        border: "1px solid #e2e8f0",
        boxShadow: "none",
        transition: "box-shadow 180ms ease, transform 180ms ease",
        "&:hover": {
          transform: "translateY(-3px)",
          boxShadow: "0 6px 20px rgba(15,30,60,0.10)",
        },
        display: "flex",
        flexDirection: "column",
        height: "100%",
      }}
    >
      <Box
        component={Link}
        href={`/products/${product.slug}`}
        sx={{
          display: "block",
          textDecoration: "none",
          color: "inherit",
          flex: 1,
        }}
      >
        <Box
          sx={{
            position: "relative",
            overflow: "hidden",
            pt: "64%",
            borderBottom: "1px solid #e2e8f0",
          }}
        >
          <SmartImage
            src={product.images[0] || "/images/placeholder.jpg"}
            alt={product.name}
            fallbackLabel={product.name}
            sx={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
              objectFit: "contain",
              objectPosition: "center",
            }}
          />
        </Box>
        <CardContent sx={{ p: { xs: 1.5, md: 2 }, pb: 1, flex: 1 }}>
          <Typography
            variant="subtitle2"
            component="div"
            sx={{ fontWeight: 700, lineHeight: 1.3, mb: 0.5 }}
            noWrap
          >
            {product.name}
          </Typography>
          <Typography
            variant="caption"
            color="text.secondary"
            display="block"
            noWrap
            sx={{ mb: 1 }}
          >
            {product.description}
          </Typography>
          <Typography
            variant="body2"
            sx={{ fontWeight: 700, color: "primary.main" }}
          >
            GHS {monthlyEstimate}/month
          </Typography>
        </CardContent>
      </Box>
      <CardActions
        sx={{
          px: { xs: 1.5, md: 2 },
          pb: { xs: 1.5, md: 2 },
          pt: 0.5,
          display: "flex",
          alignItems: "center",
        }}
      >
        <Button
          variant="contained"
          size="small"
          component="a"
          href={waLink}
          target="_blank"
          rel="noreferrer"
          startIcon={<WhatsAppIcon />}
          sx={{
            flex: 1,
            fontSize: { xs: 12, md: 13 },
            borderRadius: 1,
            bgcolor: "#25D366",
            color: "#fff",
            boxShadow: "none",
            "&:hover": { bgcolor: "#1ebe5b", boxShadow: "none" },
          }}
        >
          Buy Now
        </Button>
      </CardActions>
    </Card>
  );
}
