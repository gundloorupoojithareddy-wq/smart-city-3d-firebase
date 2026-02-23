"use client";

import { useEffect, useState } from "react";
import { Navigation } from "@/components/Navigation";
import { SummaryCards } from "@/components/SummaryCards";
import { TrafficChart } from "@/components/TrafficChart";
import { PollutionChart } from "@/components/PollutionChart";
import { City3D } from "@/components/City3D";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Skeleton } from "@/components/ui/skeleton";
import { useFirestore, useCollection, useMemoFirebase, useUser } from "@/firebase";
import { collection, query, orderBy, limit } from "firebase/firestore";
import { simulateDataIngestion } from "@/lib/data-simulator";
import { Button } from "@/components/ui/button";
import { Play, Pause, Activity, Lock } from "lucide-react";

export default function Dashboard() {
  const db = useFirestore();
  const { user, isUserLoading } = useUser();
  const [isSimulating, setIsSimulating] = useState(false);

  // Guard queries until user session is ready to prevent permission errors
  const airQualityQuery = useMemoFirebase(() => {
    if (!user) return null;
    return query(collection(db, "real_time_air_quality"), orderBy("timestamp", "desc"), limit(10));
  }, [db, user]);

  const trafficQuery = useMemoFirebase(() => {
    if (!user) return null;
    return query(collection(db, "real_time_traffic"), orderBy("timestamp", "desc"), limit(10));
  }, [db, user]);

  const alertsQuery = useMemoFirebase(() => {
    if (!user) return null;
    return query(collection(db, "alerts"), orderBy("timestamp", "desc"), limit(5));
  }, [db, user]);

  const { data: airData, isLoading: airLoading } = useCollection(airQualityQuery);
  const { data: trafficData, isLoading: trafficLoading } = useCollection(trafficQuery);
  const { data: alertsData } = useCollection(alertsQuery);

  // Simulation loop
  useEffect(() => {
    if (!isSimulating || !user) return;
    const interval = setInterval(() => {
      simulateDataIngestion(db);
    }, 5000);
    return () => clearInterval(interval);
  }, [isSimulating, db, user]);

  const latestAqi = airData?.[0]?.aqi || 45;
  const latestCongestion = trafficData?.[0]?.congestion_index || 25;
  
  const avgAqi = airData?.length 
    ? airData.reduce((acc, curr) => acc + curr.aqi, 0) / airData.length 
    : 45;
  const peakTraffic = trafficData?.length 
    ? Math.max(...trafficData.map(t => t.congestion_index)) 
    : 30;

  if (isUserLoading) {
    return (
      <div className="flex h-screen items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-4">
          <Activity className="h-10 w-10 animate-pulse text-primary" />
          <p className="text-sm font-medium animate-pulse">Initializing Secure Pulse Link...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-background">
      <Navigation />
      <main className="flex-1 pb-24 md:pb-8 md:pl-64">
        <div className="container mx-auto p-4 md:p-8 space-y-8">
          <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <Activity className="h-6 w-6 text-primary" />
                <h1 className="text-3xl font-bold tracking-tight text-foreground">Real-Time City Core</h1>
              </div>
              <p className="text-muted-foreground">3D analysis and live sensor synchronization</p>
            </div>
            <Button 
              onClick={() => setIsSimulating(!isSimulating)}
              variant={isSimulating ? "destructive" : "default"}
              className="gap-2"
            >
              {isSimulating ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
              {isSimulating ? "Stop Live Simulation" : "Start Live Feed"}
            </Button>
          </header>

          {(airLoading || trafficLoading) ? (
            <div className="space-y-8">
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {[1, 2, 3, 4].map(i => <Skeleton key={i} className="h-24 w-full" />)}
              </div>
              <Skeleton className="h-[500px] w-full" />
            </div>
          ) : (
            <>
              <SummaryCards
                avgAqi={avgAqi}
                peakTraffic={peakTraffic}
                trafficAlerts={alertsData?.filter(a => a.type === 'TRAFFIC').length || 0}
                pollutionAlerts={alertsData?.filter(a => a.type === 'POLLUTION').length || 0}
              />

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2">
                  <City3D aqi={latestAqi} congestion={latestCongestion} />
                </div>
                <div className="bg-card border rounded-xl p-6 flex flex-col gap-4">
                  <h3 className="text-lg font-bold">System Alerts</h3>
                  <div className="space-y-3 flex-1 overflow-auto">
                    {!user ? (
                      <div className="flex flex-col items-center justify-center h-full gap-2 text-muted-foreground">
                        <Lock className="h-8 w-8" />
                        <p className="text-xs">Authenticating alerts...</p>
                      </div>
                    ) : alertsData?.length === 0 ? (
                      <p className="text-sm text-muted-foreground italic">No active alerts. City is stable.</p>
                    ) : (
                      alertsData?.map(alert => (
                        <div key={alert.id} className="p-3 rounded-lg border bg-background text-sm flex flex-col gap-1 border-l-4 border-l-destructive">
                          <div className="flex justify-between items-center">
                            <span className="font-bold text-destructive">{alert.type}</span>
                            <span className="text-[10px] text-muted-foreground">{new Date(alert.timestamp).toLocaleTimeString()}</span>
                          </div>
                          <p>{alert.message}</p>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </div>

              <Tabs defaultValue="all" className="w-full">
                <TabsList className="bg-card border">
                  <TabsTrigger value="all">Comprehensive Analysis</TabsTrigger>
                  <TabsTrigger value="traffic">Traffic Flow</TabsTrigger>
                  <TabsTrigger value="pollution">Pollution Indices</TabsTrigger>
                </TabsList>
                <TabsContent value="all" className="grid gap-8 mt-4">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    <TrafficChart data={trafficData?.map(t => ({ time: new Date(t.timestamp).toLocaleTimeString(), count: t.congestion_index })) || []} />
                    <PollutionChart data={airData?.map(a => ({ time: new Date(a.timestamp).toLocaleTimeString(), aqi: a.aqi })) || []} />
                  </div>
                </TabsContent>
                <TabsContent value="traffic" className="mt-4">
                  <TrafficChart data={trafficData?.map(t => ({ time: new Date(t.timestamp).toLocaleTimeString(), count: t.congestion_index })) || []} />
                </TabsContent>
                <TabsContent value="pollution" className="mt-4">
                  <PollutionChart data={airData?.map(a => ({ time: new Date(a.timestamp).toLocaleTimeString(), aqi: a.aqi })) || []} />
                </TabsContent>
              </Tabs>
            </>
          )}
        </div>
      </main>
    </div>
  );
}