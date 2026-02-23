
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Activity, Car, Wind, MapPin } from "lucide-react";
import { PlaceHolderImages } from "@/app/lib/placeholder-images";

export default function Home() {
  const cityImage = PlaceHolderImages.find(img => img.id === "city-view");

  return (
    <div className="flex flex-col min-h-screen bg-secondary">
      <header className="px-4 lg:px-6 h-14 flex items-center bg-background/50 backdrop-blur-sm sticky top-0 z-50">
        <Link className="flex items-center justify-center gap-2" href="#">
          <Activity className="h-6 w-6 text-primary" />
          <span className="font-bold font-headline text-xl text-primary">UrbanPulse</span>
        </Link>
        <nav className="ml-auto flex gap-4 sm:gap-6">
          <Link className="text-sm font-medium hover:underline underline-offset-4" href="/dashboard">
            Dashboard
          </Link>
          <Link className="text-sm font-medium hover:underline underline-offset-4" href="/login">
            Login
          </Link>
        </nav>
      </header>
      <main className="flex-1">
        <section className="w-full py-12 md:py-24 lg:py-32 xl:py-48 relative overflow-hidden">
          <div className="container px-4 md:px-6 relative z-10">
            <div className="flex flex-col items-center space-y-4 text-center">
              <div className="space-y-2">
                <h1 className="text-3xl font-bold font-headline tracking-tighter sm:text-4xl md:text-5xl lg:text-6xl/none">
                  Smart Monitoring for <span className="text-primary">Livable Cities</span>
                </h1>
                <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl">
                  Real-time traffic and pollution analytics powered by Firebase. Empowering city planners with data-driven insights.
                </p>
              </div>
              <div className="space-x-4">
                <Button size="lg" className="rounded-full px-8" asChild>
                  <Link href="/dashboard">Go to Dashboard</Link>
                </Button>
                <Button variant="outline" size="lg" className="rounded-full px-8 bg-background/50" asChild>
                  <Link href="/login">Admin Login</Link>
                </Button>
              </div>
            </div>
          </div>
          {cityImage && (
            <div className="absolute inset-0 -z-0 opacity-20">
              <Image
                src={cityImage.imageUrl}
                alt={cityImage.description}
                fill
                className="object-cover"
                priority
                data-ai-hint={cityImage.imageHint}
              />
            </div>
          )}
        </section>

        <section className="w-full py-12 md:py-24 lg:py-32 bg-background">
          <div className="container px-4 md:px-6">
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              <div className="flex flex-col items-center text-center space-y-2 p-6 rounded-2xl bg-secondary/30">
                <div className="p-3 rounded-full bg-primary/20">
                  <Car className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold font-headline">Traffic Flow</h3>
                <p className="text-muted-foreground">Monitor vehicle congestion and peak hours with precision sensors.</p>
              </div>
              <div className="flex flex-col items-center text-center space-y-2 p-6 rounded-2xl bg-accent/10">
                <div className="p-3 rounded-full bg-accent/20">
                  <Wind className="h-8 w-8 text-accent" />
                </div>
                <h3 className="text-xl font-bold font-headline">Air Quality</h3>
                <p className="text-muted-foreground">Real-time AQI tracking to ensure a healthy environment for citizens.</p>
              </div>
              <div className="flex flex-col items-center text-center space-y-2 p-6 rounded-2xl bg-blue-100">
                <div className="p-3 rounded-full bg-blue-200">
                  <MapPin className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-bold font-headline">Actionable Insights</h3>
                <p className="text-muted-foreground">Receive instant alerts when thresholds are exceeded to take immediate action.</p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <footer className="flex flex-col gap-2 sm:flex-row py-6 w-full shrink-0 items-center px-4 md:px-6 border-t bg-background">
        <p className="text-xs text-muted-foreground">© 2024 UrbanPulse Inc. All rights reserved.</p>
        <nav className="sm:ml-auto flex gap-4 sm:gap-6">
          <Link className="text-xs hover:underline underline-offset-4" href="#">
            Terms of Service
          </Link>
          <Link className="text-xs hover:underline underline-offset-4" href="#">
            Privacy
          </Link>
        </nav>
      </footer>
    </div>
  );
}
