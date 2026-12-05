"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ChevronDown,
  FileText,
  GraduationCap,
  LayoutDashboard,
  PenBox,
  Sparkles,
} from "lucide-react";
import { Button } from "../ui/button";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
} from "../ui/dropdown-menu";
import { cn } from "@/lib/utils";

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

/**
 * Signed-in navigation. Lives in a client component so it can highlight the
 * section the user is currently in.
 */
const HeaderNav = () => {
  const pathname = usePathname();
  const isActive = (href) =>
    pathname === href || pathname.startsWith(`${href}/`);

  const onDashboard = isActive("/dashboard");
  const activeTool = growthTools.find((tool) => isActive(tool.href));

  return (
    <>
      <Button
        asChild
        variant="ghost"
        className={cn(onDashboard && "bg-accent text-foreground")}
      >
        <Link href="/dashboard" aria-current={onDashboard ? "page" : undefined}>
          <LayoutDashboard className={cn(onDashboard && "text-primary")} />
          <span className="hidden md:inline">Industry Insights</span>
        </Link>
      </Button>

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button>
            {activeTool ? <activeTool.icon /> : <Sparkles />}
            <span className="hidden md:inline">
              {activeTool ? activeTool.title : "Growth Tools"}
            </span>
            <ChevronDown className="opacity-70" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-64 p-1.5">
          <DropdownMenuLabel className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
            Growth Tools
          </DropdownMenuLabel>
          <DropdownMenuSeparator />
          {growthTools.map(({ href, icon: Icon, title, description }) => {
            const active = isActive(href);
            return (
              <DropdownMenuItem
                key={href}
                asChild
                className={cn(
                  "cursor-pointer gap-3 rounded-md p-2",
                  active && "bg-accent"
                )}
              >
                <Link href={href} aria-current={active ? "page" : undefined}>
                  <span className="icon-tile size-8">
                    <Icon className="size-4 text-primary" />
                  </span>
                  <span className="flex flex-col">
                    <span className="text-sm font-medium">{title}</span>
                    <span className="text-xs text-muted-foreground">
                      {description}
                    </span>
                  </span>
                  {active && (
                    <span className="ml-auto size-1.5 rounded-full bg-primary" />
                  )}
                </Link>
              </DropdownMenuItem>
            );
          })}
        </DropdownMenuContent>
      </DropdownMenu>
    </>
  );
};

export default HeaderNav;
