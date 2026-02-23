
"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Car, Wind, AlertTriangle, TrendingUp, Cpu } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface SummaryProps {
  avgAqi: number;
  peakTraffic: number;
  trafficAlerts: number;
  pollutionAlerts: number;
}

export function SummaryCards({ avgAqi, peakTraffic, trafficAlerts, pollutionAlerts }: SummaryProps) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {/* AQI Summary */}
      <Card className="bg-[#0a0a0a] border-white/5 border-l-4 border-l-primary shadow-xl group hover:border-white/10 transition-all">
        <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
          <CardTitle className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Moving Avg AQI</CardTitle>
          <Wind className="h-4 w-4 text-primary group-hover:scale-110 transition-transform" />
        </CardHeader>
        <CardContent>
          <div className="flex items-baseline gap-2">
            <div className="text-3xl font-black text-white">{avgAqi.toFixed(1)}</div>
            <span className="text-[10px] font-mono text-muted-foreground">INDEX</span>
          </div>
          <p className="text-[9px] text-muted-foreground mt-2 font-mono uppercase">Last 20 sensors synchronized</p>
        </CardContent>
      </Card>

      {/* Traffic Summary */}
      <Card className="bg-[#0a0a0a] border-white/5 border-l-4 border-l-accent shadow-xl group hover:border-white/10 transition-all">
        <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
          <CardTitle className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Peak Congestion</CardTitle>
          <Car className="h-4 w-4 text-accent group-hover:scale-110 transition-transform" />
        </CardHeader>
        <CardContent>
          <div className="flex items-baseline gap-2">
            <div className="text-3xl font-black text-white">{peakTraffic}%</div>
            <span className="text-[10px] font-mono text-muted-foreground">DENSITY</span>
          </div>
          <p className="text-[9px] text-muted-foreground mt-2 font-mono uppercase">Maximum flow resistance</p>
        </CardContent>
      </Card>

      {/* Traffic Alerts */}
      <Card className="bg-[#0a0a0a] border-white/5 border-l-4 border-l-yellow-500 shadow-xl group hover:border-white/10 transition-all">
        <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
          <CardTitle className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Traffic Incidents</CardTitle>
          <AlertTriangle className="h-4 w-4 text-yellow-500 group-hover:scale-110 transition-transform" />
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-3">
            <div className="text-3xl font-black text-white">{trafficAlerts}</div>
            {trafficAlerts > 0 && (
              <Badge variant="destructive" className="bg-yellow-500/10 text-yellow-500 border-yellow-500/20 text-[8px] px-2 h-5 font-bold uppercase">
                Warning
              </Badge>
            )}
          </div>
          <p className="text-[9px] text-muted-foreground mt-2 font-mono uppercase">Gridlock probability high</p>
        </CardContent>
      </Card>

      {/* Pollution Alerts */}
      <Card className="bg-[#0a0a0a] border-white/5 border-l-4 border-l-red-500 shadow-xl group hover:border-white/10 transition-all">
        <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
          <CardTitle className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Pollution Hazards</CardTitle>
          <TrendingUp className="h-4 w-4 text-red-500 group-hover:scale-110 transition-transform" />
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-3">
            <div className="text-3xl font-black text-white">{pollutionAlerts}</div>
            {pollutionAlerts > 0 && (
              <Badge variant="destructive" className="bg-red-500/10 text-red-500 border-red-500/20 text-[8px] px-2 h-5 font-bold uppercase animate-pulse">
                Critical
              </Badge>
            )}
          </div>
          <p className="text-[9px] text-muted-foreground mt-2 font-mono uppercase">AQI &gt; 150 threshold detected</p>
        </CardContent>
      </Card>
    </div>
  );
}
