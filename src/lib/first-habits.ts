// The four goals the app's onboarding offers, in its order, each with its three habits and their two-minute versions.
// Copied in English from the app: ONBOARDING_GOALS and CATALOGUE in OnePercent_MobileApp/src/features/catalogue/catalogue.ts.
// The keys are the app's own, so a habit picked here could one day be carried into the app. If the app's copy changes,
// change it here.

export interface FirstHabit {
  key: string;
  emoji: string;
  habit: string;
  // What the app calls twoMinVersion: the busy-day version
  twoMinVersion: string;
}

export interface FirstGoal {
  key: (typeof ONBOARDING_GOALS)[number];
  emoji: string;
  label: string;
  habits: FirstHabit[];
}

export const ONBOARDING_GOALS = ["shape", "happy", "travel", "love"] as const;

export const FIRST_GOALS: FirstGoal[] = [
  {
    key: "shape",
    emoji: "💪",
    label: "Get shredded",
    habits: [
      { key: "workout", emoji: "🏋️", habit: "Work out", twoMinVersion: "Do 2 push-ups" },
      { key: "steps", emoji: "🚶", habit: "Walk 10,000 steps", twoMinVersion: "Walk for 2 minutes" },
      { key: "log_meals", emoji: "📸", habit: "Log my meals", twoMinVersion: "Take a photo of one meal" },
    ],
  },
  {
    key: "happy",
    emoji: "☀️",
    label: "Feel happier",
    habits: [
      { key: "outside", emoji: "🌳", habit: "Go outside for 20 minutes", twoMinVersion: "Step outside for 2 minutes" },
      { key: "good_things", emoji: "💛", habit: "Write 3 good things", twoMinVersion: "Write 1 good thing" },
      { key: "check_in", emoji: "💬", habit: "Check in with a friend", twoMinVersion: "Send a quick hello" },
    ],
  },
  {
    key: "travel",
    emoji: "✈️",
    label: "Travel more",
    habits: [
      { key: "travel_fund", emoji: "💰", habit: "Add money to my travel fund", twoMinVersion: "Save a small amount" },
      { key: "travel_plan", emoji: "🗺️", habit: "Plan my next trip", twoMinVersion: "Save one place to visit" },
      { key: "travel_words", emoji: "🗣️", habit: "Learn 5 new words", twoMinVersion: "Learn 1 word" },
    ],
  },
  {
    key: "love",
    emoji: "❤️",
    label: "Find love",
    habits: [
      { key: "conversation", emoji: "💬", habit: "Start a conversation", twoMinVersion: "Say hello to someone new" },
      { key: "dating_message", emoji: "💌", habit: "Send a dating message", twoMinVersion: "Send one thoughtful hello" },
      { key: "social_plans", emoji: "🫶", habit: "Make social plans", twoMinVersion: "Find one event to attend" },
    ],
  },
];
