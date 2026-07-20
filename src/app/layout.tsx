import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { ThemeProvider } from "@/components/site/theme-provider";
import { PERSON } from "@/lib/portfolio/data";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://atharvahonkhambe.dev"),
  title: {
    default: `${PERSON.name} — ${PERSON.role}`,
    template: `%s · ${PERSON.name}`,
  },
  description: PERSON.bio,
  keywords: [
    "Software Engineer",
    "Backend Engineer",
    "Distributed Systems",
    "ML Infrastructure",
    "Quantitative Finance",
    "Quant Developer",
    "Python",
    "C++",
    "PyTorch",
    "LangChain",
    "Kubernetes",
    "GCP",
    "Spark",
    "Kafka",
    "Flink",
    PERSON.name,
  ],
  authors: [{ name: PERSON.fullName }],
  creator: PERSON.fullName,
  openGraph: {
    title: `${PERSON.name} — ${PERSON.role}`,
    description: PERSON.bio,
    url: "https://atharvahonkhambe.dev",
    siteName: PERSON.name,
    type: "profile",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: `${PERSON.name} — ${PERSON.role}`,
    description: PERSON.bio,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
    },
  },
  alternates: {
    canonical: "https://atharvahonkhambe.dev",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${jetbrains.variable} font-sans antialiased bg-background text-foreground`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
          disableTransitionOnChange
        >
          {children}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
