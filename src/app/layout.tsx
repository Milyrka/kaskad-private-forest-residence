import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "KASKAD — Private Forest Residence",
  description:
    "An extraordinary private residence nestled within an ancient forest. Architecture in harmony with nature.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
