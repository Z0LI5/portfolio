import SiteHeader from "@/components/SiteHeader";
import "./globals.css";
import { ReactNode } from "react";

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-white text-neutral-900 font-sans">
        <div className="min-h-screen flex flex-col items-center">
          <SiteHeader />

          <main className="flex-1 w-full max-w-4xl px-6 pt-10">{children}</main>

          <footer className="w-full border-t border-neutral-200 mt-10 py-6 text-sm text-neutral-500 text-center">
            © {new Date().getFullYear()} Nikhil Devisetty
          </footer>
        </div>
      </body>
    </html>
  );
}
