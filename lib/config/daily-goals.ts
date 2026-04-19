function envInt(name: string, fallback: number): number {
  const v = process.env[name];
  if (!v) {
    return fallback;
  }
  const n = Number.parseInt(v, 10);
  return Number.isFinite(n) && n > 0 ? n : fallback;
}

function envFloat(name: string, fallback: number): number {
  const v = process.env[name];
  if (!v) {
    return fallback;
  }
  const n = Number.parseFloat(v);
  return Number.isFinite(n) && n > 0 ? n : fallback;
}

export const dailyGoals = {
  kcal: envInt("DAILY_GOAL_KCAL", 2400),
  proteinG: envInt("DAILY_GOAL_PROTEIN_G", 150),
  carbsG: envInt("DAILY_GOAL_CARBS_G", 280),
  fatG: envInt("DAILY_GOAL_FAT_G", 80),
  hydrationGoalL: envFloat("DAILY_GOAL_HYDRATION_L", 2.5),
};
