# System Architecture

## High-Level Flow

```text
Smart Bins + Sensors + Cameras
            |
            v
   Edge / Device Data Capture
            |
            v
   AI Classification Layer
            |
            v
 Cloud Data + Rules Engine
            |
    -------------------------
    |           |           |
    v           v           v
 Citizen UI   Collector UI  Admin UI
```

## Stage 1: Smart Bin Sensing

```js
const smartBinEvent = {
  binId: "BIN-02",
  zone: "Lake District",
  fillLevel: 91,
  moisture: 62,
  weightKg: 18.4,
  imageLabel: "mixed household waste",
  timestamp: "2026-03-12T10:15:00+05:30"
};
```

## Stage 2: AI Waste Classification

```js
const classificationResult = {
  binId: "BIN-02",
  predictedClass: "biodegradable",
  probabilities: {
    biodegradable: 0.48,
    recyclable: 0.39,
    hazardous: 0.13
  },
  contaminationRisk: "low",
  confidence: 0.96
};
```

## Stage 3: Rules and Dispatch

```js
function evaluateBinStatus(bin, classification) {
  return {
    dispatchRequired: bin.fillLevel >= 80,
    hazardAlert: classification.predictedClass === "hazardous",
    rewardEligible: classification.contaminationRisk === "low",
    hotspotCandidate: bin.fillLevel >= 90
  };
}
```

## Stage 4: Route Optimization

```js
const routePlan = [
  { truck: "T-12", stop: "Lake District", priority: "high" },
  { truck: "T-09", stop: "School Block", priority: "hazardous" },
  { truck: "T-03", stop: "Transit Hub", priority: "normal" }
];
```

## Stage 5: Role-Based Applications

```js
const uiState = {
  citizen: { pointsEarned: 12, guidance: "Use recyclable bin for bottle" },
  collector: { nextStop: "Lake District", urgentQueue: 2 },
  admin: { activeHotspots: 3, openDispatches: 8 }
};
```
