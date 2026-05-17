import React from "react";
import { Box, Container, Grid, Typography } from "@mui/material";

const steps = [
  {
    num: "01",
    title: "Make a Request",
    desc: "Browse our catalogue and message us on WhatsApp with the product you want. Tell us your name and delivery location that's all we need to get started.",
  },
  {
    num: "02",
    title: "Agree to Instalment Terms",
    desc: "We'll present a flexible payment plan tailored to you. Review the instalment schedule, agree to the terms, and confirm your order with zero hidden fees.",
  },
  {
    num: "03",
    title: "Get Your Product",
    desc: "Once the terms are confirmed your product is delivered. Pay your instalments on schedule and enjoy your purchase from day one.",
  },
];

export default function HowItWorks() {
  return (
    <Box id="how-it-works" sx={{ py: { xs: 7, md: 10 }, bgcolor: "#fff" }}>
      <Container maxWidth="lg">
        {/* Heading */}
        <Box sx={{ mb: { xs: 5, md: 7 }, textAlign: "center" }}>
          <Typography
            variant="overline"
            sx={{
              display: "block",
              color: "primary.main",
              fontWeight: 600,
              letterSpacing: "0.14em",
              mb: 1,
            }}
          >
            Simple Process
          </Typography>
          <Typography
            variant="h2"
            sx={{
              fontWeight: 400,
              fontSize: { xs: 22, sm: 26, md: 30 },
              letterSpacing: "-0.01em",
              lineHeight: 1.25,
            }}
          >
            How does it work?
          </Typography>
        </Box>

        {/* Steps */}
        <Grid container spacing={{ xs: 4, md: 2 }} justifyContent="center">
          {steps.map(({ num, title, desc }, index) => (
            <Grid item xs={12} sm={4} key={num}>
              <Box
                sx={{
                  display: "flex",
                  flexDirection: { xs: "row", sm: "column" },
                  alignItems: { xs: "flex-start", sm: "center" },
                  textAlign: { xs: "left", sm: "center" },
                  gap: { xs: 2.5, sm: 0 },
                  position: "relative",
                }}
              >
                {/* Connector line between steps (desktop only) */}
                {index < steps.length - 1 && (
                  <Box
                    sx={{
                      display: { xs: "none", sm: "block" },
                      position: "absolute",
                      top: 27,
                      left: "calc(50% + 36px)",
                      width: "calc(100% - 72px)",
                      height: 1,
                      borderTop: "1.5px dashed",
                      borderColor: "rgba(46,107,214,0.25)",
                    }}
                  />
                )}

                {/* Circle */}
                <Box
                  sx={{
                    flexShrink: 0,
                    width: { xs: 48, sm: 54 },
                    height: { xs: 48, sm: 54 },
                    borderRadius: "50%",
                    border: "1.5px solid",
                    borderColor: "primary.main",
                    bgcolor: "rgba(46,107,214,0.04)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    mb: { xs: 0, sm: 2.5 },
                    zIndex: 1,
                  }}
                >
                  <Typography
                    sx={{
                      fontWeight: 700,
                      fontSize: { xs: 13, sm: 14 },
                      color: "primary.main",
                      fontFamily: "monospace",
                    }}
                  >
                    {num}
                  </Typography>
                </Box>

                {/* Text */}
                <Box>
                  <Typography
                    variant="subtitle1"
                    sx={{
                      fontWeight: 700,
                      mb: 0.75,
                      fontSize: { xs: 15, sm: 15.5 },
                    }}
                  >
                    {title}
                  </Typography>
                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{
                      lineHeight: 1.75,
                      maxWidth: { sm: 240 },
                      mx: { sm: "auto" },
                    }}
                  >
                    {desc}
                  </Typography>
                </Box>
              </Box>
            </Grid>
          ))}
        </Grid>

        {/* Bottom CTA note */}
        <Box sx={{ mt: { xs: 5, md: 7 }, textAlign: "center" }}>
          <Typography variant="body2" color="text.secondary">
            Ready to get started?{" "}
            <Box
              component="a"
              href="https://wa.me/233240091550?text=Hi%20CreditMoreGH!%20I%20would%20like%20to%20shop%20on%20credit."
              target="_blank"
              rel="noreferrer"
              sx={{ color: "#25D366", fontWeight: 600, textDecoration: "none" }}
            >
              Message us on WhatsApp
            </Box>
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}
