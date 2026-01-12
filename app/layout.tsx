import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { ThemeInitializer } from "@/components/theme/theme-initializer";
import "./globals.css";

const themeScript = `(() => {
  try {
    const stored = window.localStorage.getItem("theme");
    const systemPrefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const theme = stored === "light" || stored === "dark" ? stored : systemPrefersDark ? "dark" : "light";
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
  } catch (error) {
    document.documentElement.dataset.theme = "light";
    document.documentElement.style.colorScheme = "light";
  }
})();`;

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "M7S Labs | Full-stack IT Services",
    template: "%s | M7S Labs",
  },
  description:
    "M7S Labs delivers custom software, DevOps, AI, data, and managed services for resilient digital platforms.",
  metadataBase: new URL("https://m7slabs.com"),
  openGraph: {
    title: "M7S Labs | Full-stack IT Services",
    description:
      "Custom software, DevOps, AI, data, and managed services for enterprises that need velocity and reliability.",
    url: "https://m7slabs.com",
    siteName: "M7S Labs",
    images: [
      {
        url: "/Logo.svg",
        width: 120,
        height: 88,
        alt: "M7S Labs logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "M7S Labs | Full-stack IT Services",
    description:
      "Custom software, DevOps, AI, data, and managed services for enterprises that need velocity and reliability.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="light" suppressHydrationWarning>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <ThemeInitializer />
        <div className="flex min-h-screen flex-col">
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
