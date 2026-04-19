export type MacroGrams = {
  carbs: number;
  protein: number;
  fat: number;
};

export type FavoriteItem = {
  id: string;
  name: string;
  detail: string;
  kcal: number;
  tag?: string;
  icon: string;
};

export type FeaturedFavorite = FavoriteItem & {
  proteinG?: number;
  badge?: string;
  imageUrl: string;
};

export type RecentLogItem = {
  id: string;
  name: string;
  meta: string;
  kcal: number;
  macros: MacroGrams;
  imageUrl: string;
};

export type DashboardRecentItem = {
  id: string;
  name: string;
  kcal: number;
  imageUrl: string;
};

export type HistoryMealEntry = {
  id: string;
  name: string;
  detail?: string;
  kcal: number;
  imageUrl?: string;
};

export type HistoryMealGroup = {
  label: string;
  time: string;
  entries: HistoryMealEntry[];
  layout?: "list" | "grid";
};

export type ParsedConfirmPayload = {
  title: string;
  kcal: number;
  macros: MacroGrams;
  serving: string;
};

/** Stored client-side between parse API and /log/confirm */
export type FoodLogDraftPayload = ParsedConfirmPayload & {
  rawText: string;
  isEstimate: boolean;
  providerId?: string;
  modelId?: string;
};
