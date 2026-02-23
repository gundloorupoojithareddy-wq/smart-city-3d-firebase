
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
import { Play, Pause, Activity, ShieldAlert, Wifi, Database } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export default function Dashboard() {
  const db = useFirestore();
  const { user, isUserLoading } = useUser();
  const [isSimulating, setIsSimulating] = useState(false);

  // Queries for live datasets
  const airQualityQuery = useMemoFirebase(() => {
    if (!user) return null;
    return query(collection(db, "live_air_quality"), orderBy("timestamp", "desc"), limit(20));
  }, [db, user]);

  const trafficQuery = useMemoFirebase(() => {
    if (!user) return null;
    return query(collection(db, "live_traffic"), orderBy("timestamp", "desc"), limit(20));
  }, [db, user]);

  const alertsQuery = useMemoFirebase(() => {
    if (!user) return null;
    return query(collection(db, "system_alerts"), orderBy("timestamp", "desc"), limit(10));
  }, [db, user]);

  const { data: airData, isLoading: airLoading } = useCollection(airQualityQuery);
  const { data: trafficData, isLoading: trafficLoading } = useCollection(trafficQuery);
  const { data: alertsData } = useCollection(alertsQuery);

  // Real-time Ingestion Loop
  useEffect(() => {
    if (!isSimulating || !user) return;
    const interval = setInterval(() => {
      simulateDataIngestion(db);
    }, 5000);
    return () => clearInterval(interval);
  }, [isSimulating, db, user]);

  // Analytical Calculations
  const latestAqi = airData?.[0]?.aqi || 42;
  const latestCongestion = trafficData?.[0]?.congestion_index || 18;
  
  const avgAqi = airData?.length 
    ? airData.reduce((acc, curr) => acc + curr.aqi, 0) / airData.length 
    : 42;
    
  const peakTraffic = trafficData?.length 
    ? Math.max(...trafficData.map(t => t.congestion_index)) 
    : 0;

  if (isUserLoading) {
    return (
      <div className="flex h-screen items-center justify-center bg-[#020202]">
        <div className="flex flex-col items-center gap-6">
          <div className="relative">
            <Activity className="h-12 w-12 text-primary animate-pulse" />
            <div className="absolute inset-0 bg-primary/20 blur-xl rounded-full" />
          </div>
          <div className="space-y-2 text-center">
            <h2 className="text-xl font-bold tracking-widest uppercase font-headline">Synchronizing Core</h2>
            <p className="text-xs text-muted-foreground animate-pulse font-mono italic">Handshaking with Smart City Hub...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-background selection:bg-primary/20">
      <Navigation />
      <main className="flex-1 pb-24 md:pb-8 md:pl-64">
        <div className="container mx-auto p-4 md:p-8 space-y-10">
          <header className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/5 pb-8">
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-primary/10 rounded-lg border border-primary/20">
                  <Activity className="h-6 w-6 text-primary" />
                </div>
                <h1 className="text-4xl font-black tracking-tighter uppercase font-headline bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  Smart City Matrix
                </h1>
              </div>
              <div className="flex items-center gap-4">
                <Badge variant="outline" className="gap-2 border-primary/20 bg-primary/5 text-primary text-[10px]">
                  <Wifi className="h-3 w-3" /> LIVE FEED: {isSimulating ? 'CONNECTED' : 'DISCONNECTED'}
                </Badge>
                <Badge variant="outline" className="gap-2 border-accent/20 bg-accent/5 text-accent text-[10px]">
                  <Database className="h-3 w-3" /> FIRESTORE SYNC: ACTIVE
                </Badge>
              </div>
            </div>
            
            <Button 
              onClick={() => setIsSimulating(!isSimulating)}
              variant={isSimulating ? "destructive" : "default"}
              className="gap-3 font-bold uppercase tracking-wider h-12 px-8 rounded-full shadow-lg shadow-primary/20 transition-all hover:scale-105 active:scale-95"
            >
              {isSimulating ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}
              {isSimulating ? "Terminate Stream" : "Establish Live Feed"}
            </Button>
          </header>

          {(airLoading || trafficLoading) ? (
            <div className="space-y-12">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {[1, 2, 3, 4].map(i => <Skeleton key={i} className="h-32 w-full bg-white/5" />)}
              </div>
              <Skeleton className="h-[600px] w-full bg-white/5 rounded-2xl" />
            </div>
          ) : (
            <div className="space-y-12">
              <SummaryCards
                avgAqi={avgAqi}
                peakTraffic={peakTraffic}
                trafficAlerts={alertsData?.filter(a => a.type === 'TRAFFIC').length || 0}
                pollutionAlerts={alertsData?.filter(a => a.type === 'POLLUTION').length || 0}
              />

              <div className="grid grid-cols-1 xl:grid-cols-4 gap-8">
                <div className="xl:col-span-3">
                  <City3D aqi={latestAqi} congestion={latestCongestion} />
                </div>
                <div className="bg-[#0a0a0a] border border-white/5 rounded-2xl p-6 flex flex-col gap-6 shadow-xl">
                  <div className="flex items-center gap-2">
                    <ShieldAlert className="h-5 w-5 text-destructive" />
                    <h3 className="text-sm font-black uppercase tracking-widest text-white/90">Critical Events</h3>
                  </div>
                  <div className="space-y-4 flex-1 overflow-auto max-h-[500px] pr-2 custom-scrollbar">
                    {alertsData?.length === 0 ? (
                      <div className="flex flex-col items-center justify-center h-full gap-4 text-center">
                        <div className="p-4 rounded-full bg-white/5">
                          <Activity className="h-8 w-8 text-muted-foreground/30" />
                        </div>
                        <p className="text-xs text-muted-foreground font-mono">NOMINAL STATUS<br/>No threshold violations detected.</p>
                      </div>
                    ) : (
                      alertsData?.map(alert => (
                        <div 
                          key={alert.id} 
                          className="p-4 rounded-xl border border-white/5 bg-[#111] hover:bg-[#151515] transition-all group"
                        >
                          <div className="flex justify-between items-start mb-2">
                            <Badge variant="destructive" className="text-[9px] uppercase font-bold">
                              {alert.type}
                            </Badge>
                            <span className="text-[9px] font-mono text-muted-foreground">
                              {new Date(alert.timestamp).toLocaleTimeString()}
                            </span>
                          </div>
                          <p className="text-xs text-white/70 font-medium leading-relaxed group-hover:text-white transition-colors">
                            {alert.message}
                          </p>
                        </div>
                      ))
                    )}
                  </div>
                  <div className="mt-auto pt-6 border-t border-white/5">
                    <p className="text-[10px] font-mono text-muted-foreground text-center">
                      SECURE PULSE ENCRYPTION: AES-256
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <div className="flex items-center gap-3">
                  <div className="h-px flex-1 bg-white/5" />
                  <h2 className="text-xs font-black uppercase tracking-[0.3em] text-muted-foreground">Historical Analysis</h2>
                  <div className="h-px flex-1 bg-white/5" />
                </div>
                
                <Tabs defaultValue="comprehensive" className="w-full">
                  <div className="flex justify-center mb-8">
                    <TabsList className="bg-[#0a0a0a] border border-white/5 h-12 p-1 rounded-full px-2">
                      <TabsTrigger value="comprehensive" className="rounded-full px-8 uppercase text-[10px] font-bold tracking-widest data-[state=active]:bg-primary">Analysis</TabsTrigger>
                      <TabsTrigger value="traffic" className="rounded-full px-8 uppercase text-[10px] font-bold tracking-widest data-[state=active]:bg-accent">Traffic</TabsTrigger>
                      <TabsTrigger value="pollution" className="rounded-full px-8 uppercase text-[10px] font-bold tracking-widest data-[state=active]:bg-accent">Pollution</TabsTrigger>
                    </TabsList>
                  </div>
                  
                  <TabsContent value="comprehensive" className="mt-0">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                      <TrafficChart data={trafficData?.map(t => ({ time: new Date(t.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit', second:'2-digit'}), count: t.congestion_index })) || []} />
                      <PollutionChart data={airData?.map(a => ({ time: new Date(a.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit', second:'2-digit'}), aqi: a.aqi })) || []} />
                    </div>
                  </TabsContent>
                  <TabsContent value="traffic">
                    <TrafficChart data={trafficData?.map(t => ({ time: new Date(t.timestamp).toLocaleTimeString(), count: t.congestion_index })) || []} />
                  </TabsContent>
                  <TabsContent value="pollution">
                    <PollutionChart data={airData?.map(a => ({ time: new Date(a.timestamp).toLocaleTimeString(), aqi: a.aqi })) || []} />
                  </TabsContent>
                </Tabs>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
