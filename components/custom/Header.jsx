import React from "react";
import {
  Show,
  SignInButton,
  SignUpButton,
  UserButton,
} from "@clerk/nextjs";
import Image from "next/image";
import { Button } from "../ui/button";
import Link from "next/link";
import {
  ChevronDown,
  FileText,
  GraduationCap,
  LayoutDashboard,
  PenBox,
  Sparkles,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
} from "../ui/dropdown-menu";
import { checkUser } from "@/lib/checkUser";

const growthTools = [
  {
    href: "/resume",
    icon: FileText,
    title: "Build Resume",
    description: "ATS-friendly resume editor",
  },
  {
    href: "/ai-cover-letter",
    icon: PenBox,
    title: "Cover Letter",
    description: "Tailored letters in seconds",
  },
  {
    href: "/interview",
    icon: GraduationCap,
    title: "Interview Prep",
    description: "Mock quizzes and progress",
  },
];

const Header = async () => {
  await checkUser();

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border/60 bg-background/70 backdrop-blur-xl supports-[backdrop-filter]:bg-background/50">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center" aria-label="Shinkai home">
          <Image
            className="h-10 w-auto object-contain"
            src="/logo.png"
            alt="Shinkai"
            width={100}
            height={100}
            priority
          />
        </Link>

        <nav className="flex items-center gap-2 md:gap-3">
          <Show when="signed-out">
            <SignInButton>
              <Button variant="ghost">Sign In</Button>
            </SignInButton>
            <SignUpButton>
              <Button>Get Started</Button>
            </SignUpButton>
          </Show>

          <Show when="signed-in">
            <Button asChild variant="ghost">
              <Link href="/dashboard">
                <LayoutDashboard />
                <span className="hidden md:inline">Industry Insights</span>
              </Link>
            </Button>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button>
                  <Sparkles />
                  <span className="hidden md:inline">Growth Tools</span>
                  <ChevronDown className="opacity-70" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-64 p-1.5">
                <DropdownMenuLabel className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  Growth Tools
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                {growthTools.map(({ href, icon: Icon, title, description }) => (
                  <DropdownMenuItem
                    key={href}
                    asChild
                    className="cursor-pointer gap-3 rounded-md p-2"
                  >
                    <Link href={href}>
                      <span className="icon-tile size-8">
                        <Icon className="size-4 text-primary" />
                      </span>
                      <span className="flex flex-col">
                        <span className="text-sm font-medium">{title}</span>
                        <span className="text-xs text-muted-foreground">
                          {description}
                        </span>
                      </span>
                    </Link>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            <div className="ml-1 flex items-center">
              <UserButton
                appearance={{
                  elements: {
                    avatarBox: "h-9 w-9 ring-2 ring-primary/30",
                    userButtonPopoverCard: "shadow-xl",
                    userPreviewMainIdentifier: "font-semibold",
                  },
                }}
              />
            </div>
          </Show>
        </nav>
      </div>
    </header>
  );
};

export default Header;
