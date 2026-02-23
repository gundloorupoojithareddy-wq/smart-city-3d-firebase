
'use client';

import { collection, addDoc, serverTimestamp, query, orderBy, limit, getDocs } from 'firebase/firestore';
import { Firestore } from 'firebase/firestore';

/**
 * Simulates real-time data ingestion for a Smart City system.
 * In a real app, this would be handled by Firebase Cloud Functions.
 */
export async function simulateDataIngestion(db: Firestore) {
  const aqi = Math.floor(Math.random() * 200);
  const congestion = Math.floor(Math.random() * 100);
  const timestamp = new Date().toISOString();

  // 1. Log Air Quality
  await addDoc(collection(db, 'real_time_air_quality'), {
    latitude: 40.7128 + (Math.random() - 0.5) * 0.01,
    longitude: -74.0060 + (Math.random() - 0.5) * 0.01,
    aqi,
    pm2_5: aqi * 0.4,
    pm10: aqi * 0.6,
    timestamp,
    stationName: "Central Hub " + Math.floor(Math.random() * 5)
  });

  // 2. Log Traffic
  await addDoc(collection(db, 'real_time_traffic'), {
    latitude: 40.7128 + (Math.random() - 0.5) * 0.01,
    longitude: -74.0060 + (Math.random() - 0.5) * 0.01,
    congestion_index: congestion,
    speed: Math.max(10, 60 - (congestion * 0.5)),
    timestamp,
    roadName: "Highway " + (Math.floor(Math.random() * 10) + 1)
  });

  // 3. Generate Smart Alerts
  if (aqi > 150) {
    await addDoc(collection(db, 'alerts'), {
      type: 'POLLUTION',
      severity: 'HIGH',
      message: `Critical AQI level of ${aqi} detected in Central District.`,
      timestamp
    });
  }

  if (congestion > 85) {
    await addDoc(collection(db, 'alerts'), {
      type: 'TRAFFIC',
      severity: 'HIGH',
      message: `Gridlock alert: Traffic density exceeded 85% at Junction ${Math.floor(Math.random() * 50)}.`,
      timestamp
    });
  }
}
