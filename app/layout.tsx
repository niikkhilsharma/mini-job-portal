import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Navbar } from "@/components/Navbar/Navbar";
import { Providers } from "./providers";
import "./globals.css";
import { ThemeProvider } from "next-themes";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Mini Job Portal",
  description: "Find jobs and companies",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body>
        <ThemeProvider>
          <main className="min-h-full flex flex-col bg-background font-sans text-foreground">
            <Providers>
              <Navbar />
              <div className="mx-auto w-full max-w-7xl px-4 sm:px-6">
                {children}
              </div>
            </Providers>
          </main>
        </ThemeProvider>
      </body>
    </html>
  );
}
