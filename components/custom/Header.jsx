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
import { checkUser } from "@/lib/checkUser";
import HeaderNav from "./HeaderNav";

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
            <HeaderNav />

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
