import type { Metadata } from "next";
import "bootstrap/dist/css/bootstrap.min.css";
import "./globals.css";

export const metadata = {
  title: "Gopinath Software Developer",
  description: "Personal Portfolio of Gopinath",
  icons: {
    icon: "/G-logo.png",
    shortcut: "/G-logo.png",
    apple: "/G-logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
