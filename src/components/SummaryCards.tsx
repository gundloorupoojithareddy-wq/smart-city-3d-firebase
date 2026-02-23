"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Car, Wind, AlertTriangle, TrendingUp } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface SummaryProps {
  avgAqi: number;
  peakTraffic: number;
  trafficAlerts: number;
  pollutionAlerts: number;
}

export function SummaryCards({ avgAqi, peakTraffic, trafficAlerts, pollutionAlerts }: SummaryProps) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <Card className="overflow-hidden border-l-4 border-l-primary">
        <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
          <CardTitle className="text-sm font-medium">Average AQI</CardTitle>
          <Wind className="h-4 w-4 text-primary" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{avgAqi.toFixed(1)}</div>
          <p className="text-xs text-muted-foreground">City-wide average</p>
        </CardContent>
      </Card>
      <Card className="overflow-hidden border-l-4 border-l-accent">
        <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
          <CardTitle className="text-sm font-medium">Peak Traffic</CardTitle>
          <Car className="h-4 w-4 text-accent" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{peakTraffic}</div>
          <p className="text-xs text-muted-foreground">Highest vehicle count</p>
        </CardContent>
      </Card>
      <Card className="overflow-hidden border-l-4 border-l-yellow-500">
        <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
          <CardTitle className="text-sm font-medium">Traffic Alerts</CardTitle>
          <AlertTriangle className="h-4 w-4 text-yellow-500" />
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-2">
            <div className="text-2xl font-bold">{trafficAlerts}</div>
            {trafficAlerts > 0 && <Badge variant="destructive">Action Required</Badge>}
          </div>
          <p className="text-xs text-muted-foreground">Congestion threshold exceeded</p>
        </CardContent>
      </Card>
      <Card className="overflow-hidden border-l-4 border-l-red-500">
        <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
          <CardTitle className="text-sm font-medium">Pollution Alerts</CardTitle>
          <TrendingUp className="h-4 w-4 text-red-500" />
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-2">
            <div className="text-2xl font-bold">{pollutionAlerts}</div>
            {pollutionAlerts > 0 && <Badge variant="destructive">High Risk</Badge>}
          </div>
          <p className="text-xs text-muted-foreground">AQI &gt; 150 detected</p>
        </CardContent>
      </Card>
    </div>
  );
}
