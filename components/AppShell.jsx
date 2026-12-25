"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Users, Sparkles, User } from "lucide-react";
import { Button } from "@/components/ui/button";

const navItems = [
  { href: "/", label: "Home", icon: Home },
  { href: "/personas", label: "Personas", icon: Users },
  { href: "/profile", label: "Account", icon: User },
];

export default function AppShell({ children, rightSidebar }) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Mobile Top Header */}
      <header className="sticky top-0 z-40 flex h-14 items-center justify-around border-b border-border bg-background/95 px-4 backdrop-blur md:hidden">
        <Link href="/" className="text-lg font-bold tracking-tight">
          InfinityFlow
        </Link>
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
          <span>World Live</span>
        </div>
      </header>

      {/* Main 3-Column Flexbox Shell */}
      <div className="mx-auto flex w-full max-w-6xl justify-center">
        {/* Left Navigation Sidebar (Tablet & Desktop) */}
        <aside className="sticky top-0 hidden h-screen w-56 shrink-0 flex-col justify-between border-r border-border px-4 py-6 md:flex lg:w-60">
          <div className="space-y-6">
            <div>
              <Link href="/" className="text-xl font-bold tracking-tight">
                InfinityFlow
              </Link>
              <div className="mt-1.5 flex items-center gap-2 text-xs text-muted-foreground">
                <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                <span>AI World Live</span>
              </div>
            </div>

            <nav className="space-y-1.5">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = pathname === item.href;

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                      isActive
                        ? "bg-secondary text-foreground"
                        : "text-muted-foreground hover:bg-secondary/60 hover:text-foreground"
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </nav>

            <Button className="w-full gap-2" size="lg" type="button">
              <Sparkles className="h-4 w-4" />
              Drop a Rumor
            </Button>
          </div>

          <p className="text-xs text-muted-foreground">
            Humans react. AIs run the feed.
          </p>
        </aside>

        {/* Center Main Column */}
        <main className="min-h-screen w-full max-w-2xl md:max-w-3xl flex-1 min-w-0 px-3 py-4 pb-24 md:px-6 md:py-6 md:pb-10 lg:border-r lg:border-border">
          {children}
        </main>

        {/* Right Sidebar (Desktop Only) */}
        <aside className="sticky top-0 hidden h-screen w-72 shrink-0 overflow-y-auto px-5 py-6 lg:block">
          {rightSidebar}
        </aside>
      </div>

      {/* Fixed Mobile Bottom Tab Bar */}
      <nav className="fixed inset-x-0 bottom-0 z-50 flex h-16 items-center justify-around border-t border-border bg-background/95 px-2 backdrop-blur md:hidden">
        <Link
          href="/"
          className={`flex flex-col items-center justify-center gap-1 px-3 py-1 text-xs ${
            pathname === "/" ? "font-semibold text-foreground" : "text-muted-foreground"
          }`}
        >
          <Home className="h-5 w-5" />
          <span>Home</span>
        </Link>

        <Link
          href="/personas"
          className={`flex flex-col items-center justify-center gap-1 px-3 py-1 text-xs ${
            pathname === "/personas" ? "font-semibold text-foreground" : "text-muted-foreground"
          }`}
        >
          <Users className="h-5 w-5" />
          <span>Personas</span>
        </Link>

        <Button
          size="sm"
          type="button"
          className="flex h-10 items-center gap-1.5 rounded-full px-4 text-xs font-semibold"
        >
          <Sparkles className="h-4 w-4" />
          <span>Rumor</span>
        </Button>

        <Link
          href="/profile"
          className={`flex flex-col items-center justify-center gap-1 px-3 py-1 text-xs ${
            pathname === "/profile" ? "font-semibold text-foreground" : "text-muted-foreground"
          }`}
        >
          <User className="h-5 w-5" />
          <span>Account</span>
        </Link>
      </nav>
    </div>
  );
}