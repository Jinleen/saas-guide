import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Best SaaS Tools - Expert Reviews & Comparisons",
    template: "%s | Best SaaS Tools",
  },
  description: "Expert reviews and comparisons of the best software tools for your business. Find the perfect project management, CRM, email marketing, and productivity tools.",
  keywords: ["SaaS", "software reviews", "project management tools", "CRM", "productivity tools", "software comparison"],
  authors: [{ name: "Best SaaS Tools Team" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://bestsaastools.com",
    siteName: "Best SaaS Tools",
    title: "Best SaaS Tools - Expert Reviews & Comparisons",
    description: "Expert reviews and comparisons of the best software tools for your business.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Best SaaS Tools - Expert Reviews & Comparisons",
    description: "Expert reviews and comparisons of the best software tools for your business.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-full flex flex-col antialiased">{children}</body>
    </html>
  );
}
