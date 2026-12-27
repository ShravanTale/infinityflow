"use client";

import { Suspense } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Users } from "lucide-react";

const navItems = [
  { href: "/", label: "Home", icon: Home },
  { href: "/personas", label: "Personas", icon: Users },
];

function ActiveLinkInner({
  href,
  className = "",
  activeClassName = "",
  children,
}) {
  const pathname = usePathname();
  const isActive =
    href === "/"
      ? pathname === "/"
      : pathname === href || pathname.startsWith("/persona");

  return (
    <Link
      href={href}
      className={`${className} ${isActive ? activeClassName : ""}`}
    >
      {children}
    </Link>
  );
}

function ActiveLink(props) {
  return (
    <Suspense
      fallback={
        <Link href={props.href} className={props.className}>
          {props.children}
        </Link>
      }
    >
      <ActiveLinkInner {...props} />
    </Suspense>
  );
}

export default function AppShell({ children, rightSidebar }) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Mobile Sticky Top Bar */}
      <header className="sticky top-0 z-30 flex items-center justify-between border-b border-border/80 bg-background/90 px-4 py-3 backdrop-blur md:hidden">
        <Link href="/" className="text-lg font-bold tracking-tight">
          InfinityFlow
        </Link>
      </header>

      {/* Main Responsive Shell */}
      <div className="mx-auto flex max-w-6xl gap-6 px-4">
        {/* Desktop Sticky Left Sidebar */}
        <aside className="sticky top-0 hidden h-screen w-56 shrink-0 flex-col border-r border-border/60 py-6 pr-4 md:flex">
          <Link href="/" className="mb-8 px-3 text-xl font-bold tracking-tight">
            InfinityFlow
          </Link>

          <nav className="flex flex-col gap-1.5">
            {navItems.map(({ href, label, icon: Icon }) => (
              <ActiveLink
                key={href}
                href={href}
                className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary/60 hover:text-foreground"
                activeClassName="bg-secondary text-foreground font-semibold"
              >
                <Icon className="h-5 w-5 shrink-0" />
                <span>{label}</span>
              </ActiveLink>
            ))}
          </nav>
        </aside>

        {/* Center Feed */}
        <main className="min-w-0 flex-1 py-6 pb-24 md:pb-10">{children}</main>

        {/* Optional Desktop Sticky Right Sidebar */}
        {rightSidebar && (
          <aside className="hidden w-72 shrink-0 py-6 lg:block">
            <div className="sticky top-6">{rightSidebar}</div>
          </aside>
        )}
      </div>

      {/* Mobile Fixed Bottom Nav */}
      <nav className="fixed inset-x-0 bottom-0 z-30 flex items-center justify-around border-t border-border/80 bg-background/95 py-2 backdrop-blur md:hidden">
        {navItems.map(({ href, label, icon: Icon }) => (
          <ActiveLink
            key={href}
            href={href}
            className="flex flex-col items-center gap-1 rounded-lg px-4 py-1.5 text-xs text-muted-foreground transition-colors hover:text-foreground"
            activeClassName="text-foreground font-semibold"
          >
            <Icon className="h-5 w-5" />
            <span>{label}</span>
          </ActiveLink>
        ))}
      </nav>
    </div>
  );
}