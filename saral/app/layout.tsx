import type { Metadata } from "next";
import { Archivo, Source_Sans_3 } from "next/font/google";
import { CartProvider } from "@/context/CartContext";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import "./globals.css";

// Archivo gives the brand an earthy, energetic display voice without drifting into generic SaaS typography.
const archivo = Archivo({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
});

const sourceSans = Source_Sans_3({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://saralshakti.example"),
  title: {
    default: "Saral Shakti | Protein Everyday Staple Platform",
    template: "%s | Saral Shakti",
  },
  description:
    "Saral Shakti by Saral Foods Ltd. brings added protein with all essential amino acids to everyday Indian staples.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${archivo.variable} ${sourceSans.variable}`}>
      <body className="flex min-h-screen flex-col antialiased">
        <CartProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
