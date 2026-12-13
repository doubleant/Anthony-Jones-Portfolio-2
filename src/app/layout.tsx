import type { Metadata } from "next";
import Navbar from "../components/Navbar";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Anthony Jones Jr. | Business Intelligence Analyst", template: "%s | Anthony Jones Jr." },
  description: "Anthony Jones Jr. works in business intelligence, warehouse financial reporting, and supply chain operations.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <Navbar />
        <main id="main">{children}</main>
        <footer className="wrap footer">
          <span>Anthony Jones Jr.</span>
          <a href="mailto:ajonesjr0@outlook.com">Email Anthony</a>
        </footer>
      </body>
    </html>
  );
}
