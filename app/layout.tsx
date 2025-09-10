import type { Metadata } from "next";
import "./globals.css";
import MainNavigation from "./components/MainNavigation";

export const metadata: Metadata = {
  title: "Project Alpha",
  description: "Real Estate Management Platform",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <MainNavigation />
        {children}
      </body>
    </html>
  );
}
