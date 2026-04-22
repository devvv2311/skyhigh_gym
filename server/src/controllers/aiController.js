function extractBalancedJson(text) {
  const start = text.indexOf("{");

  if (start === -1) {
    return null;
  }

  let depth = 0;
  let inString = false;
  let escaped = false;

  for (let index = start; index < text.length; index += 1) {
    const character = text[index];

    if (escaped) {
      escaped = false;
      continue;
    }

    if (character === "\\") {
      escaped = true;
      continue;
    }

    if (character === '"') {
      inString = !inString;
      continue;
    }

    if (inString) {
      continue;
    }

    if (character === "{") {
      depth += 1;
    } else if (character === "}") {
      depth -= 1;

      if (depth === 0) {
        return text.slice(start, index + 1);
      }
    }
  }

  return null;
}

function normalizeJsonString(text) {
  return text
    .trim()
    .replace(/^```(?:json)?/i, "")
    .replace(/```$/i, "")
    .replace(/[“”]/g, '"')
    .replace(/[‘’]/g, "'")
    .replace(/,\s*([}\]])/g, "$1");
}

function parseAiJson(text) {
  const normalized = normalizeJsonString(text);

  try {
    return JSON.parse(normalized);
  } catch (error) {
    const extracted = extractBalancedJson(normalized);

    if (!extracted) {
      throw new Error("AI response was not valid JSON.");
    }

    try {
      return JSON.parse(extracted);
    } catch (nestedError) {
      const repaired = extracted.replace(/,\s*([}\]])/g, "$1");
      return JSON.parse(repaired);
    }
  }
}

let cachedModelChoice = {
  expiresAt: 0,
  models: [],
};

async function getAvailableModels(baseUrl) {
  if (cachedModelChoice.expiresAt > Date.now()) {
    return cachedModelChoice.models;
  }

  const response = await fetch(`${baseUrl}/api/tags`);
  const data = await response.json().catch(() => ({}));
  const models = (data.models || []).map((model) => model.name);

  cachedModelChoice = {
    models,
    expiresAt: Date.now() + 1000 * 60,
  };

  return models;
}

function pickInstalledModel(candidates, installedModels) {
  return candidates.find((candidate) =>
    installedModels.some((installed) => installed === candidate || installed.startsWith(`${candidate}:`))
  );
}

async function askOllama(prompt) {
  const baseUrl = process.env.OLLAMA_BASE_URL || "http://127.0.0.1:11434";
  const preferredModel = process.env.OLLAMA_MODEL || "qwen2.5:0.5b";
  const fallbackModel = process.env.OLLAMA_FALLBACK_MODEL || "llama3.2:1b";
  const candidates = [...new Set([preferredModel, fallbackModel])];
  const installedModels = await getAvailableModels(baseUrl).catch(() => []);
  const model = pickInstalledModel(candidates, installedModels) || preferredModel;

  const response = await fetch(`${baseUrl}/api/generate`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model,
      prompt,
      stream: false,
      format: "json",
      options: {
        temperature: 0.1,
        num_predict: 160,
        num_ctx: 2048,
      },
    }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data?.error || "Ollama request failed.");
  }

  return parseAiJson(data?.response || "");
}

function buildDietFallback({ goal, dietPreference, weight }) {
  const prefersVeg = String(dietPreference).toLowerCase().includes("veg");
  const proteinItems = prefersVeg
    ? ["Paneer bhurji", "Greek yogurt", "Moong chilla"]
    : ["Boiled eggs", "Grilled chicken", "Greek yogurt"];
  const calorieBase = goal === "Weight Gain" ? 2800 : goal === "Weight Loss" ? 2000 : 2400;
  const safeWeight = Number(weight) || 70;

  return {
    dailyCalories: calorieBase,
    macros: {
      protein: Math.round(safeWeight * 1.8),
      carbs: goal === "Weight Loss" ? 220 : 300,
      fat: goal === "Weight Loss" ? 60 : 75,
    },
    hydrationTip: "Aim for 3 to 4 litres of water and add one electrolyte drink after intense sessions.",
    motivation: "Stay consistent for 2 weeks before judging progress, and track sleep as seriously as workouts.",
    meals: {
      breakfast: {
        title: prefersVeg ? "High-Protein Veg Breakfast" : "High-Protein Breakfast",
        items: [proteinItems[0], "Oats or poha", "Fruit"],
      },
      lunch: {
        title: "Balanced Lunch",
        items: prefersVeg
          ? ["Dal", "Rice or roti", "Paneer or soy chunks", "Salad"]
          : ["Chicken or fish", "Rice or roti", "Vegetables", "Salad"],
      },
      dinner: {
        title: "Recovery Dinner",
        items: prefersVeg
          ? ["Paneer or tofu", "Roti", "Mixed vegetables"]
          : ["Egg curry or chicken", "Roti", "Mixed vegetables"],
      },
      snacks: {
        title: "Gym Snacks",
        items: ["Banana", "Peanuts or almonds", proteinItems[1], proteinItems[2]],
      },
    },
  };
}

function pickPlanFallback({ goal, level, days, budget, injuries, plans }) {
  const safeDays = Number(days) || 3;
  const safeBudget = Number(budget) || 3000;

  const scoredPlans = plans.map((plan) => {
    let score = 0;
    const price = Number(plan.price) || 0;
    const featuresText = (plan.features || []).join(" ").toLowerCase();

    score -= Math.abs(price - safeBudget) / 250;
    if (price <= safeBudget) {
      score += 4;
    }
    if (goal.toLowerCase().includes("gain") && /strength|coaching|trainer|nutrition/.test(featuresText)) {
      score += 3;
    }
    if (goal.toLowerCase().includes("loss") && /cardio|diet|coach|nutrition/.test(featuresText)) {
      score += 3;
    }
    if (safeDays >= 5) {
      score += 1;
    }

    return { ...plan, score };
  });

  const bestPlan = scoredPlans.sort((first, second) => second.score - first.score)[0] || plans[0];

  return {
    recommendedPlan: bestPlan?.name || "Recommended Plan",
    why: `${bestPlan?.name || "This plan"} fits a ${level.toLowerCase()} member targeting ${goal.toLowerCase()} with ${safeDays} training days per week and a budget near Rs ${safeBudget}. ${injuries ? `It also keeps your note about ${injuries} in mind.` : "It keeps the routine simple and sustainable."}`,
    schedule: [
      {
        week: "Week 1",
        focus: "Build consistency and learn technique",
        days: [`${goal} foundation session`, "Mobility + core", "Light cardio or recovery walk"],
      },
      {
        week: "Week 2",
        focus: "Increase training quality",
        days: ["Main workout A", "Main workout B", safeDays >= 4 ? "Conditioning day" : "Recovery + stretching"],
      },
      {
        week: "Week 3",
        focus: "Progressive overload",
        days: ["Strength or hypertrophy block", "Accessory work", safeDays >= 5 ? "Extra focused session" : "Cardio finishers"],
      },
      {
        week: "Week 4",
        focus: "Solidify routine and review recovery",
        days: ["Repeat strongest sessions", "Reduce form mistakes", "Measure energy and results"],
      },
    ],
  };
}

export async function generateDietPlan(request, response) {
  try {
    const { age, weight, height, gender, goal, bmi, dietPreference } = request.body;

    if (!age || !weight || !height || !gender || !goal || !bmi || !dietPreference) {
      return response.status(400).json({ message: "Please send complete BMI and diet details." });
    }

    const prompt = `Return compact JSON only with keys dailyCalories, macros, hydrationTip, motivation, meals. Meals must include breakfast, lunch, dinner, snacks. Each meal must have title and items array with 2 to 4 short items. Diet preference is ${dietPreference}. If pure vegetarian, do not include egg, chicken, fish, or meat. If non-vegetarian, you may include eggs or lean meat. Keep it practical for an Indian gym member. Stats: age ${age}, weight ${weight}kg, height ${height}cm, gender ${gender}, goal ${goal}, BMI ${bmi}.`;
    let result;

    try {
      result = await askOllama(prompt);
    } catch (error) {
      result = buildDietFallback({ goal, dietPreference, weight });
    }

    response.json(result);
  } catch (error) {
    response.status(500).json({ message: error.message || "Could not generate diet plan." });
  }
}

export async function recommendPlan(request, response) {
  try {
    const { goal, level, days, budget, injuries, plans } = request.body;

    if (!goal || !level || !days || !budget || !Array.isArray(plans) || !plans.length) {
      return response.status(400).json({ message: "Please send complete plan recommendation details." });
    }

    const prompt = `Return JSON only with keys recommendedPlan, why, schedule. Schedule must be an array of 4 items with week, focus, and days array. Keep the explanation concise and beginner-friendly. Available gym plans: ${JSON.stringify(
      plans
    )}. User goal ${goal}, level ${level}, days per week ${days}, budget Rs ${budget}, injuries ${injuries || "none"}.`;
    let result;

    try {
      result = await askOllama(prompt);
    } catch (error) {
      result = pickPlanFallback({ goal, level, days, budget, injuries, plans });
    }

    response.json(result);
  } catch (error) {
    response.status(500).json({ message: error.message || "Could not recommend plan." });
  }
}
