const bins = [
  { id: "BIN-02", zone: "Lake District", fill: 91, priority: 3 },
  { id: "BIN-04", zone: "School Block", fill: 87, priority: 3 },
  { id: "BIN-01", zone: "Market Ward", fill: 78, priority: 2 },
  { id: "BIN-03", zone: "Transit Hub", fill: 64, priority: 1 }
];

function optimizeRoute(queue) {
  return queue
    .filter((bin) => bin.fill >= 75)
    .sort((a, b) => b.priority - a.priority || b.fill - a.fill)
    .map((bin, index) => ({
      stopNumber: index + 1,
      binId: bin.id,
      zone: bin.zone
    }));
}

console.log(optimizeRoute(bins));
