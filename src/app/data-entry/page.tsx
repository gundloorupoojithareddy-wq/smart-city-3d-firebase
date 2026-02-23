
"use client";

import { useState } from "react";
import { Navigation } from "@/components/Navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Car, Wind, CheckCircle2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function DataEntry() {
  const { toast } = useToast();
  const [submittingTraffic, setSubmittingTraffic] = useState(false);
  const [submittingPollution, setSubmittingPollution] = useState(false);

  const handleTrafficSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmittingTraffic(true);
    // Simulate Firestore save
    setTimeout(() => {
      setSubmittingTraffic(false);
      toast({
        title: "Traffic Data Saved",
        description: "Entry successfully added to Firestore.",
      });
      (e.target as HTMLFormElement).reset();
    }, 1000);
  };

  const handlePollutionSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmittingPollution(true);
    // Simulate Firestore save
    setTimeout(() => {
      setSubmittingPollution(false);
      toast({
        title: "Pollution Data Saved",
        description: "Air quality data synchronized with database.",
      });
      (e.target as HTMLFormElement).reset();
    }, 1000);
  };

  return (
    <div className="flex min-h-screen bg-secondary/50">
      <Navigation />
      <main className="flex-1 pb-24 md:pb-8 md:pl-64">
        <div className="container mx-auto p-4 md:p-8 max-w-4xl space-y-8">
          <header className="flex flex-col gap-2">
            <h1 className="text-3xl font-bold font-headline tracking-tight text-primary">Data Management</h1>
            <p className="text-muted-foreground">Manually input environmental and traffic data</p>
          </header>

          <div className="grid gap-8 md:grid-cols-2">
            {/* Traffic Data Form */}
            <Card className="border-t-4 border-t-primary">
              <CardHeader>
                <div className="flex items-center gap-2 mb-2">
                  <Car className="h-5 w-5 text-primary" />
                  <CardTitle>Traffic Log</CardTitle>
                </div>
                <CardDescription>Enter real-time vehicle movement data</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleTrafficSubmit} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="traffic-loc">Location</Label>
                    <Input id="traffic-loc" placeholder="e.g. North Avenue" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="vehicle-count">Vehicle Count</Label>
                    <Input id="vehicle-count" type="number" min="0" placeholder="e.g. 150" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="congestion">Congestion Level</Label>
                    <Select required>
                      <SelectTrigger id="congestion">
                        <SelectValue placeholder="Select level" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="low">Low</SelectItem>
                        <SelectItem value="medium">Medium</SelectItem>
                        <SelectItem value="high">High</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <Button type="submit" className="w-full" disabled={submittingTraffic}>
                    {submittingTraffic ? "Saving..." : "Log Traffic Data"}
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Pollution Data Form */}
            <Card className="border-t-4 border-t-accent">
              <CardHeader>
                <div className="flex items-center gap-2 mb-2">
                  <Wind className="h-5 w-5 text-accent" />
                  <CardTitle>Air Quality Log</CardTitle>
                </div>
                <CardDescription>Enter atmospheric pollution monitoring data</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handlePollutionSubmit} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="aqi-loc">Monitoring Station</Label>
                    <Input id="aqi-loc" placeholder="e.g. Downtown Central" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="aqi-val">AQI Value</Label>
                    <Input id="aqi-val" type="number" min="0" max="500" placeholder="e.g. 42" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="pollution-level">Pollution Level</Label>
                    <Select required>
                      <SelectTrigger id="pollution-level">
                        <SelectValue placeholder="Select status" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="good">Good</SelectItem>
                        <SelectItem value="moderate">Moderate</SelectItem>
                        <SelectItem value="poor">Poor</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <Button type="submit" variant="secondary" className="w-full bg-accent hover:bg-accent/90 text-white" disabled={submittingPollution}>
                    {submittingPollution ? "Saving..." : "Log Pollution Data"}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
