
"use client";

import { useEffect, useState } from "react";
import { Navigation } from "@/components/Navigation";
import { SummaryCards } from "@/components/SummaryCards";
import { TrafficChart } from "@/components/TrafficChart";
import { PollutionChart } from "@/components/PollutionChart";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Skeleton } from "@/components/ui/skeleton";

// Mock data for initial visualization
const MOCK_TRAFFIC = [
  { time: "08:00", count: 120, location: "Main St" },
  { time: "10:00", count: 180, location: "Main St" },
  { time: "12:00", count: 210, location: "Main St" },
  { time: "14:00", count: 160, location: "Main St" },
  { time: "16:00", count: 240, location: "Main St" },
  { time: "18:00", count: 290, location: "Main St" },
  { time: "20:00", count: 150, location: "Main St" },
];

const MOCK_POLLUTION = [
  { time: "08:00", aqi: 45, location: "Downtown" },
  { time: "10:00", aqi: 52, location: "Downtown" },
  { time: "12:00", aqi: 155, location: "Downtown" },
  { time: "14:00", aqi: 180, location: "Downtown" },
  { time: "16:00", aqi: 120, location: "Downtown" },
  { time: "18:00", aqi: 90, location: "Downtown" },
  { time: "20:00", aqi: 60, location: "Downtown" },
];

export default function Dashboard() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const avgAqi = MOCK_POLLUTION.reduce((acc, curr) => acc + curr.aqi, 0) / MOCK_POLLUTION.length;
  const peakTraffic = Math.max(...MOCK_TRAFFIC.map(t => t.count));
  const trafficAlerts = MOCK_TRAFFIC.filter(t => t.count > 200).length;
  const pollutionAlerts = MOCK_POLLUTION.filter(p => p.aqi > 150).length;

  return (
    <div className="flex min-h-screen bg-secondary/50">
      <Navigation />
      <main className="flex-1 pb-24 md:pb-8 md:pl-64">
        <div className="container mx-auto p-4 md:p-8 space-y-8">
          <header className="flex flex-col gap-2">
            <h1 className="text-3xl font-bold font-headline tracking-tight">Analytics Dashboard</h1>
            <p className="text-muted-foreground">Monitor city vitals in real-time</p>
          </header>

          {loading ? (
            <div className="space-y-8">
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {[1, 2, 3, 4].map(i => <Skeleton key={i} className="h-24 w-full" />)}
              </div>
              <Skeleton className="h-[400px] w-full" />
            </div>
          ) : (
            <>
              <SummaryCards
                avgAqi={avgAqi}
                peakTraffic={peakTraffic}
                trafficAlerts={trafficAlerts}
                pollutionAlerts={pollutionAlerts}
              />

              <Tabs defaultValue="all" className="w-full">
                <TabsList className="bg-background border">
                  <TabsTrigger value="all">All Insights</TabsTrigger>
                  <TabsTrigger value="traffic">Traffic Only</TabsTrigger>
                  <TabsTrigger value="pollution">Pollution Only</TabsTrigger>
                </TabsList>
                <TabsContent value="all" className="grid gap-8 mt-4">
                  <TrafficChart data={MOCK_TRAFFIC} />
                  <PollutionChart data={MOCK_POLLUTION} />
                </TabsContent>
                <TabsContent value="traffic" className="mt-4">
                  <TrafficChart data={MOCK_TRAFFIC} />
                </TabsContent>
                <TabsContent value="pollution" className="mt-4">
                  <PollutionChart data={MOCK_POLLUTION} />
                </TabsContent>
              </Tabs>
            </>
          )}
        </div>
      </main>
    </div>
  );
}
