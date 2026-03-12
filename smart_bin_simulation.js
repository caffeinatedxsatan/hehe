function simulateSmartBin(binId, zone) {
  return {
    binId,
    zone,
    fillLevel: Math.floor(60 + Math.random() * 35),
    moisture: Math.floor(20 + Math.random() * 60),
    weightKg: Number((8 + Math.random() * 14).toFixed(1)),
    imageCaptured: true,
    timestamp: new Date().toISOString()
  };
}

console.log(simulateSmartBin("BIN-02", "Lake District"));
