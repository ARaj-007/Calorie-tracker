import type {
  DashboardRecentItem,
  FeaturedFavorite,
  FavoriteItem,
  HistoryMealGroup,
  ParsedConfirmPayload,
  RecentLogItem,
} from "./types";

export const featuredFavorite: FeaturedFavorite = {
  id: "feat-1",
  name: "Mediterranean Power Bowl",
  detail: "420 kcal",
  kcal: 420,
  proteinG: 32,
  badge: "High Protein",
  icon: "restaurant",
  imageUrl:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuAwTzfyLVePQhEMdwVk9_W8Se5NT3diqbbErdgcAv8ZzM2Cm1cykCIt22I2DTnO4lzQrlRCCHIPlXVAGZeHfK8isTtkztfzg7VCwdbK_jl6EmP4q9fvjPTKpAA3SwYT1iXwpA-W5bO4LpEEc3qUNYSebSPd_IOEsZU6yWYX8nB8U_T2P3SJDIBcp0QLBfzqQdbhPQH46-V3-5wiHo6Qu3DoLK3BJCmUDPy4orPgooaPu1D0HiIw3xz54o36QcwvX0woYpNTII1j79A",
};

export const favoriteItems: FavoriteItem[] = [
  {
    id: "f1",
    name: "Oat Milk Latte",
    detail: "120 kcal • 12oz",
    kcal: 120,
    tag: "Daily Morning",
    icon: "coffee",
  },
  {
    id: "f2",
    name: "Avocado Toast",
    detail: "280 kcal • 2 slices",
    kcal: 280,
    tag: "Breakfast",
    icon: "egg",
  },
  {
    id: "f3",
    name: "Whey Shake",
    detail: "150 kcal • 30g Protein",
    kcal: 150,
    tag: "Post-Workout",
    icon: "fitness_center",
  },
  {
    id: "f4",
    name: "Grilled Salmon",
    detail: "320 kcal • 200g",
    kcal: 320,
    tag: "Dinner",
    icon: "restaurant",
  },
];

export const recentLogs: RecentLogItem[] = [
  {
    id: "r1",
    name: "Garden Salad with Lemon",
    meta: "Logged 2 hours ago • Lunch",
    kcal: 180,
    macros: { carbs: 12, protein: 4, fat: 8 },
    imageUrl:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCfY8i1-dwjiqKuCL0qdtmg9N7yD5Hs6XG_UyHpU5WKtfukGE9eWkB4D0MTiNxqmKvrd4HkDlgghdyhjmP6w86Qy81dCxywU3-tG_13iYfNfx_Ia8S4tfzlV9vUECihO-mkgw5z5iN4NWYITbJoJNXFiObcDqUgOfx5x3aHA1QG1oWX_Bgh-xwJZQSXxtzqRjJMEtqtmxQvn8fmnAJk0POeldDWcx3njBOcq1IQ4Fk7uX5a9MQQ9Y1k-VtZTl3xEPINsodC3eKDbDs",
  },
  {
    id: "r2",
    name: "Peanut Butter Protein Bar",
    meta: "Logged yesterday • Snack",
    kcal: 210,
    macros: { carbs: 18, protein: 20, fat: 9 },
    imageUrl:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCXdlszVYy_af6iMpzHYgNc1Q0jCdVK_q7LDbJKZH3K3TC25bn_p91cGpU2Qijx9hulUnTim-3mbK5ESjvD5y-qdkJr2-r00SpdwzbFigd-ZGkWvnizR1cd2CwZt262bpjBKKq6jJMEgKw22XzW-TFmIIP_LR9KXutfhFHvcfF-eML_B3yDp1KbQmuWT7dYkfKHT1AVVPtka31x_xeYhqi5F7yRlLMTyyVsUwqYVv9VhrTjB_lieltuBM5KeSs1boOXN_Sg1uGa6PE",
  },
  {
    id: "r3",
    name: "Mixed Raw Nuts",
    meta: "Logged 2 days ago • Snack",
    kcal: 165,
    macros: { carbs: 4, protein: 5, fat: 14 },
    imageUrl:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBF7G7Tdezrq20R97s6OEN31rBtkOJbgZl-oEr4OEaCXXjzofmPiV2xPtqE4f2qYt8Zp6-hKz-fmCcQ50VYZlwdn9Q4fiOeUBQ3mj8dfpp_4hesEhkBuszlPWqNhLo5VMtVwMrM13s1QJDHMmqwKx6ZuE8U1teJT_yarjLEMadI7MyoM2XnCvJmTRNjOhvVLbMNAvXgHGjDWR_ExgS2pRW9X5j4Md-PBv8mhWpG50Qi6ZKmkiXrDVMn49hMTv6pkmbFykZ1_61EWQs",
  },
];

export const dashboardRecent: DashboardRecentItem[] = [
  {
    id: "d1",
    name: "Steel Cut Oatmeal",
    kcal: 320,
    imageUrl:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuARjVcHy8T-PpxQ-5V8GfoXaV7XQzvuTwiCODzjFJGQKTAfdcxkGiFvdaUI7WpY1Nom7qWshtizBXIrPBO47RR2vENMGKpSiJeCqiYwSpEf_qpOuAcKDlSyC7onpnIdVRxFA8UT5A1Tr89kNnFfFOY7qrVwOobERRipUCcsUy4C5s0Lh405aZvDQQ2kJV22eF9ZRGQwofWeOSmQlxMdSUVk1WqL2Ii87r9JnuCO0NlcHSK_uDICZk-B9LAfDKixFmb1l6CM-KggPzs",
  },
  {
    id: "d2",
    name: "Grilled Chicken Salad",
    kcal: 450,
    imageUrl:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAelpoZxJyNWFX16Xoe9bZm20kWPcIDSKMSmTztHrGGe9c7xDu1MAHbIABf8Qhr-6uhmZc0UOKhhi_giGCvIvJOEHXVVnZNyGrK2oOr_J_mT6FJK0pOjBTZeV0M1cYBTU0UWsIKBr2llgnz2WAI6w-rZn6C8LK-00ZVaWV02zPw13v4BVB_M4xsd7PXe6mJqJrEmzS-Ot8CqxtZHfFeuh9tkmfIOMTmZ6A5dCrW2835XpM0WbaGi9qFrr-q7XUqNHGKPEqf7MA4o5k",
  },
  {
    id: "d3",
    name: "Berry Smoothie Bowl",
    kcal: 285,
    imageUrl:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuC4jJCmfVYHnQreIk-xZRGVX6BGv7DxOBfZc7rN6sRo5NdK-K6onVU-gHsEUQYu363huKqi55CeBF2EgxDtG8wEkTbiZ6ZX48IAMAs7t9ZGZkeA2fUK-_H_vwaxN97zUYdynmFcGURD2vulBt8bLb80tD6S42HCpTLPN1-8c6pbP32hHJBth6VlIJhgPySJ_33PdQGqymJmmhg9XGiieQmnqBjDHr-x4WHjxZIo1uMcAgJCKBbxhXk_P3yaRe-HdgrPf6JSFU_BmTI",
  },
  {
    id: "d4",
    name: "Greek Yogurt & Honey",
    kcal: 190,
    imageUrl:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCK1UZ1tcGj9ykvNfSK4_GKYbG0SJhL17Gjk6AKvtbEJD8hvv2NeunTWJJ1CTpdEjvZzZFzqQZxUpZ9aC_tjD_HN-qHDi17ktI4TKlosOGzaXCmYk5phgoqofW9UqWUccDxxqQHYazcAUK38X4pXPSF_V-NSYdJtlLeb9eeEtjIsta_Y9WRU18QOsKhqfV9JiBDzwWGTMROdG3hhcjWMkRR5cheYYk0G0AC8rCTG_4ne7uBO5LO0RGdr7hPimT5oQmqAaTSagJNauw",
  },
];

export const dashboardGoals = {
  remainingKcal: 1240,
  dailyGoalKcal: 2400,
  consumedFraction: 0.48,
  macros: {
    protein: { current: 84, goal: 150 },
    proteinPct: 56,
    carbs: { current: 142, goal: 280 },
    carbsPct: 50,
    fats: { current: 32, goal: 80 },
    fatsPct: 40,
  },
  hydration: { currentL: 0.8, goalL: 2.5, filledDrops: 3 },
};

export const historyGroups: HistoryMealGroup[] = [
  {
    label: "Breakfast",
    time: "08:15 AM",
    entries: [
      {
        id: "h1",
        name: "Avocado Sourdough Toast",
        detail: "with poached egg & chili flakes",
        kcal: 340,
      },
      {
        id: "h2",
        name: "Black Coffee",
        detail: "No sugar",
        kcal: 2,
      },
    ],
  },
  {
    label: "Lunch",
    time: "01:30 PM",
    entries: [
      {
        id: "h3",
        name: "Quinoa Power Bowl",
        detail: "Roasted chickpeas, kale, tahini",
        kcal: 520,
        imageUrl:
          "https://lh3.googleusercontent.com/aida-public/AB6AXuB4qhLyE8hSiaLy7ZO7Tkkbx53XuVViAyjiPFl_olgwq7Rictdl3M_P9JrdGJzTMvw9d9q8-qPV33GzLXmVNw-4i5kBFUZ8Ery6kgMV1LwomyPufRzaW-AECM5TEWcyhyi9WuUUFGiSu6x9oqoIdzNreu1v5sS9oQ5yxp4nn_XCgIcRN_8_uSnKvq8OzxBNvyQlBKvFHIZKrCh_PXUqbzbGzOWbOHIYmlNNwYpQYlqc302_fnoXEKQHihM4xbYy7tm61jINzQYpz-s",
      },
    ],
  },
  {
    label: "Snacks",
    time: "04:45 PM",
    layout: "grid",
    entries: [
      { id: "h4", name: "Greek Yogurt", kcal: 120 },
      { id: "h5", name: "Handful Almonds", kcal: 160 },
    ],
  },
  {
    label: "Dinner",
    time: "07:50 PM",
    entries: [
      {
        id: "h6",
        name: "Grilled Sea Bass",
        detail: "Asparagus, lemon herb butter",
        kcal: 410,
      },
    ],
  },
];

export const historySummary = {
  dailyTotalKcal: 1552,
  remainingKcal: 448,
  progressPct: 77.6,
  dateLabel: "Thursday, Oct 24",
};

export const parsedConfirm: ParsedConfirmPayload = {
  title: "Avocado Toast with Poached Egg",
  kcal: 342,
  macros: { protein: 14, carbs: 28, fat: 22 },
  serving: "1 slice, 1 egg",
};
