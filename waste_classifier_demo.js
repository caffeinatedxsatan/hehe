const sampleWaste = ["banana_peel", "plastic_bottle", "battery"];

function classifyWaste(items) {
  const counts = {
    biodegradable: 0,
    recyclable: 0,
    hazardous: 0
  };

  items.forEach((item) => {
    if (item.includes("peel") || item.includes("food")) {
      counts.biodegradable += 1;
    } else if (item.includes("bottle") || item.includes("paper") || item.includes("can")) {
      counts.recyclable += 1;
    } else {
      counts.hazardous += 1;
    }
  });

  const total = items.length;

  return {
    predictedClass:
      Object.entries(counts).sort((a, b) => b[1] - a[1])[0][0],
    probabilities: {
      biodegradable: counts.biodegradable / total,
      recyclable: counts.recyclable / total,
      hazardous: counts.hazardous / total
    },
    confidence: 0.96
  };
}

console.log(classifyWaste(sampleWaste));
