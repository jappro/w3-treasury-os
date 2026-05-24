import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "W3 Treasury OS — AI-Powered Financial Automation",
  description: "Composable stablecoin routing powered by W3.io",
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
