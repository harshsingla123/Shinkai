import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import Header from "@/components/custom/Header";
import Footer from "@/components/custom/Footer";
import { ClerkProvider } from "@clerk/nextjs";
import { dark } from "@clerk/ui/themes";
import { Toaster } from "@/components/ui/sonner";

const geistSans = Geist({ subsets: ["latin"], variable: "--font-geist-sans" });
const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
});

export const metadata = {
  title: "Shinkai",
  description: "AI Resume Builder, Cover Letter Generator, and Interview Prep",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} font-sans flex min-h-screen flex-col`}
      >
        {/* Clerk Core 3: ClerkProvider goes inside <body>, not around <html> */}
        <ClerkProvider appearance={{ theme: dark }} afterSignOutUrl="/">
          <ThemeProvider
            attribute="class"
            defaultTheme="dark"
            enableSystem
            disableTransitionOnChange
          >
            <div className="page-glow" aria-hidden />
            <Header />

            <main className="flex-1">
              <Toaster richColors position="top-center" />
              {children}
            </main>

            <Footer />
          </ThemeProvider>
        </ClerkProvider>
      </body>
    </html>
  );
}
