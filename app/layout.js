import { Geist, Geist_Mono, Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import Header from "@/components/custom/Header";
import { ClerkProvider } from "@clerk/nextjs";
import { dark } from "@clerk/ui/themes";
import { Toaster } from "@/components/ui/sonner";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Shinkai",
  description: "AI Resume Builder, Cover Letter Generator, and Interview Prep",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.className}`}>
        {/* Clerk Core 3: ClerkProvider goes inside <body>, not around <html> */}
        <ClerkProvider appearance={{ theme: dark }} afterSignOutUrl="/">
          <ThemeProvider
            attribute="class"
            defaultTheme="dark"
            enableSystem
            disableTransitionOnChange
          >
            {/* header */}
            <Header />

            <main className="min-h-screen mb-64">
              <Toaster richColors />
              {children}
            </main>
            {/* footer */}
            <footer className="bg-muted/65 py-12">
              <div className="container mx-auto text-center text-gray-200">
                
              </div>
            </footer>
          </ThemeProvider>
        </ClerkProvider>
      </body>
    </html>
  );
}
