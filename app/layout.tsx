import type { Metadata } from "next"
import { Poppins } from "next/font/google"
// @ts-ignore - Next.js provides side-effect CSS import declarations at build time
import "../styles/globals.css"
import PageLoader from "@/components/PageLoader"

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "600"],
  variable: "--font-poppins",
})

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_BASE_URL || "https://guslaaa.github.io/Portofolio/"),
  title: {
    default: "Gusla | Portfolio",
    template: "%s | Gusla Portfolio",
  },
  description: "Personal portfolio of guslaaa. Software Developer specializing in Next.js, Node.js, and modern web development.",
  keywords: ["guslaaa", "Portfolio", "Software Developer", "Web Development", "Backend", "Frontend", "Next.js", "React", "Node.js"],
  authors: [{ name: "guslaaa" }],
  creator: "guslaaa",
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: "/",
    title: "guslaaa | Portfolio",
    description: "Personal portfolio of guslaaa. Software Developer specializing in Next.js, Node.js, and modern web development.",
    siteName: "guslaaa Portfolio",
    images: [
      {
        url: "/images/hero.jpg",
        width: 1200,
        height: 630,
        alt: "guslaaa Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "guslaaa | Portfolio",
    description: "Personal portfolio of guslaaa. Software Developer specializing in Next.js, Node.js, and modern web development.",
    images: ["/images/hero.jpg"],
    creator: "@guslaaa",
  },
  icons: {
    icon: "/images/hero.jpg",
    shortcut: "/images/hero.jpg",
    apple: "/images/hero.jpg",
  },
  alternates: {
    canonical: "/",
  },
  verification: {
    google: "ZbLhiilDbtLDyIx5eH6Jeoe1jPkXNKId-LhXG1HhLWA",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${poppins.className} antialiased`}>
        <PageLoader />
        {children}
      </body>
    </html>
  )
}

