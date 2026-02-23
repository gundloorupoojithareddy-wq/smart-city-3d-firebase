
'use client';

import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { Firestore } from 'firebase/firestore';

/**
 * Advanced Simulator: Mimics live API responses from OpenWeather and TomTom.
 */
export async function simulateDataIngestion(db: Firestore) {
  const timestamp = new Date().toISOString();
  
  // 1. Air Quality Simulation (OpenWeather-like)
  const aqi = Math.floor(Math.random() * 250); // 0-250 range
  await addDoc(collection(db, 'live_air_quality'), {
    latitude: 40.7128 + (Math.random() - 0.5) * 0.05,
    longitude: -74.0060 + (Math.random() - 0.5) * 0.05,
    aqi: aqi,
    pm2_5: +(aqi * 0.45).toFixed(2),
    pm10: +(aqi * 0.65).toFixed(2),
    co: +(Math.random() * 1.5).toFixed(2),
    no2: +(Math.random() * 0.5).toFixed(2),
    timestamp,
    stationName: "Live Node " + (Math.floor(Math.random() * 8) + 1)
  });

  // 2. Traffic Simulation (TomTom-like)
  const congestion = Math.floor(Math.random() * 100);
  await addDoc(collection(db, 'live_traffic'), {
    latitude: 40.7128 + (Math.random() - 0.5) * 0.05,
    longitude: -74.0060 + (Math.random() - 0.5) * 0.05,
    congestion_index: congestion,
    speed: Math.max(5, 75 - (congestion * 0.6)),
    timestamp,
    roadName: "Sector Grid " + String.fromCharCode(65 + Math.floor(Math.random() * 10))
  });

  // 3. Automated Alert Generation
  if (aqi > 150) {
    await addDoc(collection(db, 'system_alerts'), {
      type: 'POLLUTION',
      severity: 'HIGH',
      value: aqi,
      message: `CRITICAL: AQI ${aqi} exceeds safety threshold in residential zone.`,
      timestamp
    });
  }

  if (congestion > 80) {
    await addDoc(collection(db, 'system_alerts'), {
      type: 'TRAFFIC',
      severity: 'HIGH',
      value: congestion,
      message: `TRAFFIC ALERT: 80%+ gridlock detected on Main Arterial.`,
      timestamp
    });
  }
}
