import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  weight: ["100", "300", "400", "500", "700", "900"],
  display: "swap",
  fallback: ["system-ui", "sans-serif"],
  preload: true,
  adjustFontFallback: true,
});
export const metadata: Metadata = {
  title: "Sumit Mahat",
  keywords: [
    "Sumit Mahat",
    "Portfolio",
    "Web Developer",
    "Software Engineer",
    "Full Stack Developer",
    "React Developer",
    "Next.js Developer",
    "JavaScript Developer",
    "TypeScript Developer",
    "Frontend Developer",
    "Backend Developer",
    "MERN Stack Developer",
    "Node.js Developer",
    "Express.js Developer",
    "MongoDB Developer",
    "Web Design",
    "UI/UX Designer",
    "Web Development",
    "Software Development",
    "Programming",
    "Coding",
  ],
  description:
    "Sumit Mahat's Portfolio - A Web Developer and Software Engineer",
  authors: [{ name: "Sumit Mahat", url: "https://sumitmahat.com" }],
  creator: "Sumit Mahat",
  openGraph: {
    title: "Sumit Mahat",
    description:
      "Sumit Mahat's Portfolio - A Web Developer and Software Engineer",
    url: "https://sumitmahat.com",
    siteName: "Sumit Mahat",
    images: [
      {
        url: "https://assets.aceternity.com/portfolio-og-image.png",
        width: 1200,
        height: 630,
        alt: "Sumit Mahat Portfolio",
      },
    ],
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" style={{ colorScheme: "dark" }}>
      <body className={`${montserrat.variable} antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
