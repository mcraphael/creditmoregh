import React from "react";
import { Box, Container, Grid, Stack, Typography } from "@mui/material";
import ProductCard from "../../components/ProductCard";
import ProductsSearch from "../../components/ProductsSearch";
import CategoryFilter from "../../components/CategoryFilter";
import { demoProducts } from "../../data/products";
import Link from "next/link";

type PageProps = {
  searchParams: { [key: string]: string | string[] | undefined };
};

export default function AllProductsPage({ searchParams }: PageProps) {
  const rawQ = Array.isArray(searchParams.q)
    ? searchParams.q[0]
    : searchParams.q;
  const rawCat = Array.isArray(searchParams.cat)
    ? searchParams.cat[0]
    : searchParams.cat;
  const query = (rawQ ?? "").toLowerCase().trim();
  const cat = (rawCat ?? "").trim();

  const categories = Array.from(
    new Set(demoProducts.map((p) => p.category).filter(Boolean)),
  ) as string[];

  const products = demoProducts.filter((p) => {
    const matchesQuery =
      !query ||
      p.name.toLowerCase().includes(query) ||
      p.description.toLowerCase().includes(query) ||
      p.category?.toLowerCase().includes(query);
    const matchesCat = !cat || p.category === cat;
    return matchesQuery && matchesCat;
  });

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#fafbff" }}>
      {/* Page header bar */}
      <Box
        sx={{
          bgcolor: "#fff",
          borderBottom: "1px solid",
          borderColor: "divider",
          py: { xs: 1, md: 1.25 },
        }}
      >
        <Container maxWidth="lg">
          <Stack
            direction="row"
            alignItems="center"
            justifyContent="space-between"
            flexWrap="wrap"
            gap={2}
          >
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
              ← Home
            </Typography>
            <ProductsSearch initialQuery={rawQ ?? ""} />
          </Stack>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ py: { xs: 4, md: 6 } }}>
        {(query || cat) && (
          <Typography variant="body2" sx={{ mb: 3, color: "text.secondary" }}>
            {products.length} result{products.length !== 1 ? "s" : ""}
            {query && (
              <>
                {" "}
                for{" "}
                <Box
                  component="span"
                  sx={{ fontWeight: 600, color: "text.primary" }}
                >
                  &ldquo;{rawQ}&rdquo;
                </Box>
              </>
            )}
            {cat && (
              <>
                {" "}
                in{" "}
                <Box
                  component="span"
                  sx={{ fontWeight: 600, color: "text.primary" }}
                >
                  {cat}
                </Box>
              </>
            )}
          </Typography>
        )}

        {/* Sidebar + grid layout */}
        <Box
          sx={{
            display: { xs: "block", md: "flex" },
            gap: 4,
            alignItems: "flex-start",
          }}
        >
          <CategoryFilter categories={categories} current={cat} />

          <Box sx={{ flex: 1, minWidth: 0 }}>
            {products.length > 0 ? (
              <Grid container spacing={{ xs: 1.5, md: 2.5 }}>
                {products.map((product) => (
                  <Grid item xs={6} sm={4} md={3} key={product.id}>
                    <ProductCard product={product} />
                  </Grid>
                ))}
              </Grid>
            ) : (
              <Box sx={{ py: 10, textAlign: "center" }}>
                <Typography
                  variant="h6"
                  sx={{ fontWeight: 400, color: "text.secondary", mb: 1 }}
                >
                  No products found
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Try a different keyword or{" "}
                  <Box
                    component={Link}
                    href="/products"
                    sx={{ color: "primary.main", textDecoration: "none" }}
                  >
                    browse all products
                  </Box>
                </Typography>
              </Box>
            )}
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
