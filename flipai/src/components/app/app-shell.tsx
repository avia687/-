"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";
import { LogOut, Plus, ShieldCheck, Sparkles, User } from "lucide-react";
import { navItems } from "@/components/app/nav-config";
import { Logo } from "@/components/logo";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { Dropdown, DropdownItem, DropdownSeparator } from "@/components/ui/dropdown";
import { cn } from "@/lib/utils";

export type ShellUser = {
  name?: string | null;
  email?: string | null;
  role?: string;
  plan?: string;
};

function isActive(pathname: string, href: string) {
  if (href === "/dashboard") return pathname === "/dashboard";
  return pathname === href || pathname.startsWith(href + "/");
}

export function AppShell({
  user,
  children,
}: {
  user: ShellUser;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const initial = (user.name || user.email || "?").trim().charAt(0).toUpperCase();

  return (
    <div className="min-h-screen">
      {/* Desktop sidebar */}
      <aside className="fixed inset-y-0 start-0 z-30 hidden w-60 flex-col bg-[hsl(228_10%_8%)] px-3 py-5 text-[hsl(42_25%_88%)] lg:flex">
        <div className="px-2">
          <Logo />
        </div>
        <nav className="mt-8 flex flex-1 flex-col gap-1">
          {navItems.map((item) => {
            const active = isActive(pathname, item.href);
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "relative flex min-h-11 items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium transition-colors",
                  active
                    ? "bg-white/[0.07] text-white before:absolute before:inset-y-2 before:start-0 before:w-0.5 before:rounded-sm before:bg-[hsl(14_95%_62%)]"
                    : "text-white/60 hover:bg-white/[0.05] hover:text-white",
                )}
              >
                <Icon className="h-5 w-5" />
                {item.label}
              </Link>
            );
          })}
          {user.role === "admin" && (
            <Link
              href="/admin"
              className={cn(
                "relative flex min-h-11 items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium transition-colors",
                isActive(pathname, "/admin")
                  ? "bg-white/[0.07] text-white"
                  : "text-white/60 hover:bg-white/[0.05] hover:text-white",
              )}
            >
              <ShieldCheck className="h-5 w-5" />
              ניהול
            </Link>
          )}
        </nav>

        <Link
          href="/analyze"
          className="mt-3 flex items-center justify-center gap-2 press rounded-md bg-[hsl(14_95%_62%)] px-4 py-3 text-sm font-semibold text-[hsl(228_10%_7%)] transition-colors hover:brightness-110"
        >
          <Plus className="h-4 w-4" />
          נתח מוצר
        </Link>
      </aside>

      {/* Top bar */}
      <header className="sticky top-0 z-20 flex h-14 items-center justify-between border-b bg-background/80 px-4 backdrop-blur lg:pe-6 lg:ps-[16rem]">
        <div className="lg:hidden">
          <Logo />
        </div>
        <div className="hidden lg:block" />
        <div className="flex items-center gap-1">
          <ThemeToggle />
          <Dropdown
            trigger={
              <button className="flex h-10 items-center gap-2 rounded-lg px-2 transition-colors hover:bg-muted">
                <span className="flex h-8 w-8 items-center justify-center rounded-sm bg-primary text-sm font-bold text-primary-foreground">
                  {initial}
                </span>
                <span className="hidden text-sm font-medium sm:block">
                  {user.name || "החשבון שלי"}
                </span>
              </button>
            }
          >
            {(close) => (
              <>
                <div className="px-2.5 py-2">
                  <p className="truncate text-sm font-semibold">
                    {user.name || "משתמש"}
                  </p>
                  <p className="truncate text-xs text-muted-foreground">
                    {user.email}
                  </p>
                  {user.plan && (
                    <span className="mt-1.5 inline-flex items-center gap-1 rounded-full bg-accent px-2 py-0.5 text-[11px] font-semibold text-primary">
                      <Sparkles className="h-3 w-3" />
                      מסלול {planLabel(user.plan)}
                    </span>
                  )}
                </div>
                <DropdownSeparator />
                <Link href="/settings" onClick={close}>
                  <DropdownItem>
                    <User className="h-4 w-4" />
                    הגדרות חשבון
                  </DropdownItem>
                </Link>
                <DropdownItem
                  onClick={() => signOut({ callbackUrl: "/" })}
                  className="text-destructive hover:bg-destructive/10"
                >
                  <LogOut className="h-4 w-4" />
                  התנתקות
                </DropdownItem>
              </>
            )}
          </Dropdown>
        </div>
      </header>

      {/* Main */}
      <main className="px-4 pb-24 pt-6 lg:ps-[16rem] lg:pe-6 lg:pb-10">
        <div className="mx-auto w-full max-w-5xl">{children}</div>
      </main>

      {/* Mobile bottom nav */}
      <nav className="fixed inset-x-0 bottom-0 z-30 bg-[hsl(228_10%_8%)] pb-[env(safe-area-inset-bottom)] text-white lg:hidden">
        <div className="mx-auto grid max-w-md grid-cols-4">
          {navItems.map((item) => {
            const active = isActive(pathname, item.href);
            const Icon = item.icon;
            if (item.primary) {
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="flex flex-col items-center justify-center py-1.5"
                >
                  <span
                    className={cn(
                      "flex h-11 w-11 -translate-y-3 items-center justify-center rounded-md bg-[hsl(14_95%_62%)] text-[hsl(228_10%_7%)] transition-transform duration-200 ease-standard",
                      active && "scale-105",
                    )}
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="-mt-2 text-[11px] font-medium text-[hsl(14_95%_70%)]">
                    {item.label}
                  </span>
                </Link>
              );
            }
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex min-h-[56px] flex-col items-center justify-center gap-1 py-2.5 text-[11px] font-medium transition-colors",
                  active ? "text-white" : "text-white/55",
                )}
              >
                <Icon className="h-5 w-5" />
                {item.label}
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}

function planLabel(plan: string) {
  return plan === "pro" ? "Pro" : plan === "seller" ? "Seller" : "חינם";
}
