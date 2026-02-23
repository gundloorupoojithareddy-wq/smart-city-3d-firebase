
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Database, Activity, LogOut, Car, Wind } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const navItems = [
  { label: "Dashboard", icon: LayoutDashboard, href: "/dashboard" },
  { label: "Data Entry", icon: Database, href: "/data-entry" },
];

export function Navigation() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 flex h-16 items-center justify-around border-t bg-background/80 px-4 backdrop-blur-md md:left-0 md:top-0 md:h-screen md:w-64 md:flex-col md:justify-start md:border-r md:border-t-0 md:px-2 md:py-8">
      <div className="hidden md:flex md:items-center md:gap-2 md:px-4 md:mb-8">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
          <Activity className="h-5 w-5" />
        </div>
        <span className="text-xl font-bold font-headline tracking-tight text-primary">UrbanPulse</span>
      </div>

      <div className="flex w-full items-center justify-around md:flex-col md:gap-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;
          return (
            <Link key={item.href} href={item.href} className="w-full">
              <Button
                variant={isActive ? "secondary" : "ghost"}
                className={cn(
                  "flex w-full flex-col h-14 md:flex-row md:h-10 md:justify-start gap-1 md:gap-3",
                  isActive && "text-primary bg-secondary/80",
                  !isActive && "text-muted-foreground"
                )}
              >
                <Icon className="h-5 w-5" />
                <span className="text-[10px] md:text-sm font-medium">{item.label}</span>
              </Button>
            </Link>
          );
        })}
      </div>

      <div className="hidden md:mt-auto md:block w-full px-2">
        <Button variant="ghost" className="w-full justify-start gap-3 text-muted-foreground" asChild>
          <Link href="/">
            <LogOut className="h-5 w-5" />
            <span>Logout</span>
          </Link>
        </Button>
      </div>
    </nav>
  );
}
