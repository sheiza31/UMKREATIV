import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "material-symbols/outlined.css";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "UMKREATIV - Solusi Desain & Branding UMKM",
  description: "UMKREATIV adalah platform yang menyediakan berbagai layanan kreatif dan branding untuk membantu UMKM berkembang dan naik kelas.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="bg-surface font-body-md text-on-surface antialiased selection:bg-secondary-container selection:text-on-surface">
        {children}
      </body>
    </html>
  );
}
