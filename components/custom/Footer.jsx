import Image from "next/image";
import Link from "next/link";

const links = [
  { href: "/dashboard", label: "Industry Insights" },
  { href: "/resume", label: "Resume Builder" },
  { href: "/ai-cover-letter", label: "Cover Letters" },
  { href: "/interview", label: "Interview Prep" },
];

const Footer = () => {
  return (
    <footer className="border-t bg-background/60">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 py-10 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
        <div className="space-y-3">
          <Link href="/" className="inline-flex items-center">
            <Image
              src="/logo.png"
              alt="Shinkai"
              width={100}
              height={100}
              className="h-9 w-auto object-contain"
            />
          </Link>
          <p className="max-w-xs text-sm text-muted-foreground">
            Your AI-powered career companion: insights, resumes, cover letters
            and interview practice in one place.
          </p>
        </div>

        <nav className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>

      <div className="border-t">
        <p className="mx-auto max-w-7xl px-4 py-5 text-xs text-muted-foreground sm:px-6 lg:px-8">
          © {new Date().getFullYear()} Shinkai. Built to help you go deeper in
          your career.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
