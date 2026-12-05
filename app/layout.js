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
  title: { default: "Shinkai", template: "%s · Shinkai" },
  description: "AI Resume Builder, Cover Letter Generator, and Interview Prep",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} font-sans flex min-h-screen flex-col`}
      >
        {/* Clerk Core 3: ClerkProvider goes inside <body>, not around <html> */}
        <ClerkProvider
          appearance={{
            theme: dark,
            // Match Clerk's sign-in/sign-up and user menu to the app palette
            variables: {
              colorPrimary: "#4fd6dc",
              colorPrimaryForeground: "#0b1a24",
              colorBackground: "#131821",
              colorInput: "#1a202b",
              colorForeground: "#f3f5f8",
              colorMutedForeground: "#9aa3b2",
              borderRadius: "0.75rem",
              fontFamily: "var(--font-geist-sans), sans-serif",
            },
          }}
          afterSignOutUrl="/"
        >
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
