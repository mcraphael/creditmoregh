import React from "react";
import "../styles/globals.css";
import Providers from "./providers";
import Header from "../components/Header";
import Footer from "../components/Footer";

export const metadata = {
  title: "CreditMoreGH",
  description: "Buy essential home appliances on flexible credit in Ghana.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Providers>
          <Header />
          {children}
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
