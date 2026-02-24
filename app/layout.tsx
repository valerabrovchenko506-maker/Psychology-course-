import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Psychology That Works",
  description: "Improve your life using practical psychological mechanisms.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="min-h-screen">
          {children}
        </div>
      </body>
    </html>
  );
}
