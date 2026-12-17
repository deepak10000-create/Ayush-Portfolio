import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";
import CustomCursor from "@/components/CustomCursor";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

const title = "Aayush Mishra — Senior React Native Developer";
const description =
  "Senior React Native and full-stack developer with 5+ years building iOS and Android apps, plus Python and Django APIs. Based in Raipur.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: {
    title,
    description,
    siteName: "Aayush Mishra",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${poppins.variable} h-full antialiased`}
    >
      <body className={`${inter.variable} ${poppins.variable} min-h-screen bg-ink text-cream flex flex-col antialiased`}>
        <CustomCursor />
        {children}
      </body>
    </html>
  );
}
