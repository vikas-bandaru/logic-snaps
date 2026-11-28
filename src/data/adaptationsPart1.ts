import type { DailyPuzzle, QuestionAdaptation } from "../types/curriculum";

export const ADAPTATIONS_PART_1: Record<
  string,
  { kids: QuestionAdaptation; grown: QuestionAdaptation }
> = {
  // Unit 1 · Lesson 0: Number patterns
  "0-0-0": {
    kids: {
      q: "🚂 The toy train whistles at 7:00, 7:15, 7:30, 7:45, 8:00… How many minutes past 8 is the first whistle after 8:00?",
      why: "Add 15 minutes each time: after 8:00 comes 8:15, which is 15 minutes past 8!",
    },
    grown: {
      q: "🕒 A cron job runs every 15 minutes: 7:00, 7:15, 7:30, 7:45, 8:00… At what minute past 8:00 does the next run trigger?",
      why: "A 15-minute interval after 8:00 triggers at 8:15:00 — 15 minutes past the hour.",
    },
  },
  "0-0-1": {
    kids: {
      q: "🌟 Leo collects 10 star stickers in week 1, 20 in week 2, 40 in week 3, and 80 in week 4. How many in week 5?",
      why: "The stickers double every week: 80 × 2 = 160 stickers!",
    },
    grown: {
      q: "📈 Monthly cloud storage usage doubles each quarter: 10 GB, 20 GB, 40 GB, 80 GB. Projected usage next quarter (GB)?",
      why: "Exponential 2× growth from 80 GB yields 160 GB.",
    },
  },
  "0-0-2": {
    kids: {
      q: "🐸 Froggy hops 5, 10, 15, 20… Which lily pad comes next?",
      why: "Froggy jumps +5 every hop: 20 + 5 = 25!",
    },
    grown: {
      q: "📊 Sprint velocity across four releases: 5, 10, 15, 20 points. Continuing linearly, what is next?",
      why: "Constant increment of +5 gives 20 + 5 = 25.",
    },
  },
  "0-0-3": {
    kids: {
      q: "🚀 Rocket countdown: 100, 90, 80, 70… What number comes next?",
      why: "Count down by 10 each step: 70 − 10 = 60!",
    },
    grown: {
      q: "📉 Remaining sprint backlog: 100, 90, 80, 70 tickets. At the same burn rate, how many remain next?",
      why: "Subtracting 10 tickets per cycle gives 70 − 10 = 60.",
    },
  },
  "0-0-4": {
    kids: {
      q: "🍪 You stack 3, 6, 9, 12 cookies on four plates. Each plate gets 3 more cookies than the one before.",
      why: "6 − 3, 9 − 6, and 12 − 9 are all 3 more cookies!",
    },
    grown: {
      q: "📑 An API retry delay of 3s, 6s, 9s, 12s follows a constant linear step of +3s.",
      why: "First differences are uniformly +3 across every consecutive pair.",
    },
  },

  // Unit 1 · Lesson 1: Growing gaps
  "0-1-0": {
    kids: {
      q: "🧱 Tower heights: 2, 6, 12, 20, 30 blocks. How many blocks in the next tower?",
      why: "You add 4, then 6, then 8, then 10 — so next add 12 → 42 blocks!",
    },
    grown: {
      q: "📦 Cumulative user signups (in k): 2, 6, 12, 20, 30. Following the second-order trend, what is next?",
      why: "First differences grow by +2 (+4, +6, +8, +10), so the next jump is +12 → 42.",
    },
  },
  "0-1-1": {
    kids: {
      q: "🐾 Puppy steps: 1, 2, 4, 7, 11… How many steps next?",
      why: "The steps grow by +1, +2, +3, +4, so next is +5 → 16!",
    },
    grown: {
      q: "🔎 Packet sequence offsets: 1, 2, 4, 7, 11. What is the next offset?",
      why: "Increments are +1, +2, +3, +4; adding +5 produces 16.",
    },
  },
  "0-1-2": {
    kids: {
      q: "⚽ Maya scores 1 goal on Monday, 3 total by Tuesday, 6 by Wednesday, 10 by Thursday. Total by Friday?",
      why: "She adds +2, +3, +4, and then +5 goals → 15!",
    },
    grown: {
      q: "🤝 Total pairwise connections in a team of n people: 1 (2 devs), 3 (3 devs), 6 (4 devs), 10 (5 devs). For 6 devs?",
      why: "Adding a 6th person adds 5 new handshakes: 10 + 5 = 15.",
    },
  },
  "0-1-3": {
    kids: {
      q: "🟦 Square tiles: 1×1 = 1, 2×2 = 4, 3×3 = 9, 4×4 = 16. How many tiles in a 5×5 square?",
      why: "5 rows of 5 tiles make 5 × 5 = 25 tiles!",
    },
    grown: {
      q: "🖥️ Matrix cell counts scale quadratically: 1, 4, 9, 16. What is the next square size?",
      why: "Perfect squares n² for n = 1..4; for n = 5, 5² = 25.",
    },
  },
  "0-1-4": {
    kids: {
      q: "🎈 In 2, 6, 12, 20, you add the exact same number every single time.",
      why: "Nope! First you add 4, then 6, then 8 — the jumps keep getting bigger.",
    },
    grown: {
      q: "📊 The series 2, 6, 12, 20 exhibits constant linear growth.",
      why: "False: successive differences are 4, 6, and 8, indicating quadratic rather than linear growth.",
    },
  },

  // Unit 1 · Lesson 2: Picture patterns
  "0-2-0": {
    kids: {
      q: "🐶🐱🐶🐱🐶 … which pet comes next in line?",
      options: ["🐶", "🐱", "🐰", "🐸"],
      why: "Dog and cat take turns, so after dog comes cat!",
    },
    grown: {
      q: "🔄 Load balancer alternation: Server A, Server B, Server A, Server B, Server A … next?",
      options: ["Server A", "Server B", "Fallback C", "Timeout"],
      why: "Strict round-robin between two nodes routes next to Server B.",
    },
  },
  "0-2-1": {
    kids: {
      q: "🚦 Put the street crossing light in order starting from Stop (Red).",
      steps: ["🔴 Red", "🟡 Yellow", "🟢 Green"],
      why: "Red means stop, Yellow means get ready, Green means go!",
    },
    grown: {
      q: "🚦 Order the standard state transition cycle starting from Halt.",
      steps: ["🔴 Red (Halt)", "🟡 Amber (Transition)", "🟢 Green (Proceed)"],
      why: "Deterministic signal state machines step Red → Amber → Green.",
    },
  },
  "0-2-2": {
    kids: {
      q: "🍓🍓🫐🍓🍓🫐🍓🍓 … which berry goes next on the skewer?",
      options: ["🍓", "🫐", "🍇", "🍒"],
      why: "The pattern is two strawberries then one blueberry — next is 🫐!",
    },
    grown: {
      q: "🗂️ Backup cadence: Incremental, Incremental, Full, Incremental, Incremental, Full, Incremental, Incremental … next?",
      options: ["Incremental", "Full", "Archive", "Snapshot"],
      why: "The 3-step cycle [Inc, Inc, Full] finishes with a Full backup.",
    },
  },
  "0-2-3": {
    kids: {
      q: "📅 Music class is every other day: Mon, Wed, Fri, Sun, … what day is next?",
      options: ["Mon", "Tue", "Wed", "Thu"],
      why: "Skip one day after Sunday (skip Monday) → Tuesday!",
    },
    grown: {
      q: "📆 Bi-daily automated audit runs: Mon, Wed, Fri, Sun, … which day runs next?",
      options: ["Mon", "Tue", "Wed", "Thu"],
      why: "A +2 day cadence wraps past Sunday (skipping Monday) to Tuesday.",
    },
  },
  "0-2-4": {
    kids: {
      q: "⭐🌙⭐🌙⭐ — the next sticker in the row is 🌙.",
      why: "Star and moon take turns, so moon comes right after star!",
    },
    grown: {
      q: "🔀 Binary clock signal 1, 0, 1, 0, 1 — the next bit in the alternating wave is 0.",
      why: "Alternating bit states invert each tick: after 1 comes 0.",
    },
  },

  // Unit 2 · Lesson 0: Bigger, smaller, equal
  "1-0-0": {
    kids: {
      q: "🍦 A cone costs ₹32 at Scoop Spot and ₹29 at Frosty Fun. Which shop saves you money?",
      options: ["Scoop Spot", "Frosty Fun", "Same price"],
      why: "29 is smaller than 32, so Frosty Fun is cheaper!",
    },
    grown: {
      q: "💼 Cloud egress costs ₹32/TB with Vendor A and ₹29/TB with Vendor B. Which vendor is cheaper?",
      options: ["Vendor A", "Vendor B", "Identical"],
      why: "₹29 < ₹32, making Vendor B the lower-cost option.",
    },
  },
  "1-0-1": {
    kids: {
      q: "🎮 Game A has 250 points and Game B has 205 points. 250 is bigger than 205.",
      why: "50 is more than 05, so 250 > 205!",
    },
    grown: {
      q: "💳 An invoice of ₹250 exceeds a ₹205 quote.",
      why: "Comparing tens places confirms 250 > 205.",
    },
  },
  "1-0-2": {
    kids: {
      q: "🪙 You split 100 gold coins equally with your friend. How many coins do you each get?",
      options: ["25 coins", "50 coins", "40 coins", "10 coins"],
      why: "Half of 100 is 100 ÷ 2 = 50 coins!",
    },
    grown: {
      q: "⚖️ Two co-founders split a ₹100k grant 50/50. What is each share?",
      options: ["₹25k", "₹50k", "₹40k", "₹10k"],
      why: "A 50% allocation of 100 is 100 ÷ 2 = 50.",
    },
  },
  "1-0-3": {
    kids: {
      q: "🍉 Half a kilogram (0.5 kg) of watermelon is heavier than 400 g of grapes.",
      why: "0.5 kg = 500 g, and 500 g is heavier than 400 g!",
    },
    grown: {
      q: "📦 A 0.5 kg parcel exceeds a 400 g shipping tier limit.",
      why: "Converting units: 0.5 kg = 500 g, and 500 g > 400 g.",
    },
  },
  "1-0-4": {
    kids: {
      q: "📚 Shelf A holds 1.5 boxes of comics. Shelf B holds 2 boxes. Which shelf holds more?",
      options: ["Shelf A", "Shelf B", "Equal"],
      why: "2 whole boxes is more than 1.5 boxes!",
    },
    grown: {
      q: "📡 Tier A offers 1.5 GB/day. Tier B offers 2 GB/day. Which provides greater daily bandwidth?",
      options: ["Tier A", "Tier B", "Equal"],
      why: "2 GB > 1.5 GB per day.",
    },
  },

  // Unit 2 · Lesson 1: Put things in order
  "1-1-0": {
    kids: {
      q: "🎒 Put your school morning steps in order!",
      steps: ["Wake up", "Brush teeth", "Eat breakfast", "Pack backpack", "Hop on school bus"],
      why: "Each morning step comes in order so you don't brush teeth on the bus!",
    },
    grown: {
      q: "🚀 Order a typical software release pipeline from start to finish.",
      steps: ["Write code", "Run unit tests", "Code review", "Merge to main", "Deploy to production"],
      why: "Downstream stages depend on upstream gates passing first.",
    },
  },
  "1-1-1": {
    kids: {
      q: "🏆 Order the game high scores from smallest to biggest.",
      steps: ["38", "54", "67", "81", "95"],
      why: "Start with 38 and go up step by step to 95!",
    },
    grown: {
      q: "📊 Sort endpoint p95 latencies (ms) from fastest to slowest.",
      steps: ["38", "54", "67", "81", "95"],
      why: "Ascending sort orders numeric values from minimum (38) to maximum (95).",
    },
  },
  "1-1-2": {
    kids: {
      q: "🧸 Order these toys from cheapest to most expensive.",
      steps: ["Sticker ₹15", "Yo-yo ₹20", "Puzzle ₹60", "Board game ₹220"],
      why: "15 is least, then 20, then 60, then 220!",
    },
    grown: {
      q: "💳 Order monthly SaaS plans from lowest to highest tier.",
      steps: ["Starter ₹15", "Basic ₹20", "Pro ₹60", "Enterprise ₹220"],
      why: "Ascending price comparison: 15 < 20 < 60 < 220.",
    },
  },
  "1-1-3": {
    kids: {
      q: "🛝 Slide line: Aria is ahead of Ben, and Ben is ahead of Chloe. Who slides last?",
      options: ["Aria", "Ben", "Chloe"],
      why: "Aria → Ben → Chloe. Chloe is behind both!",
    },
    grown: {
      q: "📋 Task queue: Job A blocks Job B, and Job B blocks Job C. Which job runs last?",
      options: ["Job A", "Job B", "Job C"],
      why: "Dependency chain A → B → C places Job C at the end.",
    },
  },
  "1-1-4": {
    kids: {
      q: "🦒 If Giraffe is taller than Zebra, and Zebra is taller than Monkey, then Giraffe is taller than Monkey.",
      why: "Yes! Comparing heights works like a chain.",
    },
    grown: {
      q: "📈 If Asset A outperforms B, and B outperforms C, then A outperforms C (transitivity).",
      why: "Strict total orders like numerical performance are always transitive.",
    },
  },

  // Unit 2 · Lesson 2: Min, max and between
  "1-2-0": {
    kids: {
      q: "🚲 Four bike bells cost ₹140, ₹120, ₹155, ₹130. Which is the cheapest?",
      options: ["₹140", "₹120", "₹155", "₹130"],
      why: "120 is the smallest number of the four!",
    },
    grown: {
      q: "🚕 Ride-share quotes: ₹140, ₹120, ₹155, ₹130. Which is the minimum fare?",
      options: ["₹140", "₹120", "₹155", "₹130"],
      why: "min(140, 120, 155, 130) = 120.",
    },
  },
  "1-2-1": {
    kids: {
      q: "🎢 Junior Coaster is for kids aged 13 to 19. Can a 17-year-old ride?",
      why: "17 is at least 13 AND no more than 19 — right in between!",
    },
    grown: {
      q: "🎚️ Safe operating band is 13 to 19 units inclusive. Is a reading of 17 in-bounds?",
      why: "13 ≤ 17 ≤ 19 evaluates to true.",
    },
  },
  "1-2-2": {
    kids: {
      q: "🎟️ Kids club is for ages 13 to 19. Is a 20-year-old between 13 and 19?",
      why: "No! 20 is older than 19.",
    },
    grown: {
      q: "📏 Valid range is [13, 19]. Does 20 fall within bounds?",
      why: "False: 20 > 19 exceeds the upper bound.",
    },
  },
  "1-2-3": {
    kids: {
      q: "🎯 Arcade scores: 45, 78, 62, 91, 59. What is the highest score?",
      why: "Check each score and keep the biggest one: 91!",
    },
    grown: {
      q: "📊 Throughput samples (req/s): 45, 78, 62, 91, 59. What was the peak throughput?",
      why: "Scanning for the maximum value yields 91.",
    },
  },
  "1-2-4": {
    kids: {
      q: "🌡️ Afternoon temperatures: 31, 29, 34, 28, 33 °C. What was the coolest day?",
      why: "Keep the smallest number you see: 28 °C!",
    },
    grown: {
      q: "📉 Latency readings (ms): 31, 29, 34, 28, 33. What was the best (lowest) latency?",
      why: "Tracking the running minimum finds 28.",
    },
  },

  // Unit 3 · Lesson 0: Yes or No statements
  "2-0-0": {
    kids: {
      q: "❓ Which question can be answered with ONLY 'YES' or 'NO'?",
      options: ["What is your name?", "Is it sunny outside?", "What is for lunch?", "Where is my shoe?"],
      why: "A yes/no question only needs YES or NO — like 'Is it sunny outside?'!",
    },
    grown: {
      q: "🔍 Which prompt represents a Boolean predicate (returns strictly TRUE or FALSE)?",
      options: ["What is the request ID?", "Is the user authenticated?", "How many rows matched?", "Where is the config file?"],
      why: "Only 'Is the user authenticated?' evaluates cleanly to a binary Boolean.",
    },
  },
  "2-0-1": {
    kids: {
      q: "🐶 '5 puppies is more than 3 puppies' is TRUE.",
      why: "5 > 3, so YES, it is TRUE!",
    },
    grown: {
      q: "📏 The comparison expression `5 > 3` evaluates to TRUE.",
      why: "5 exceeds 3, so the relational predicate is TRUE.",
    },
  },
  "2-0-2": {
    kids: {
      q: "📆 'A week has 8 days' is TRUE.",
      why: "Wait — a week has 7 days, so that is FALSE!",
    },
    grown: {
      q: "🗓️ Assertion: 'A standard calendar week contains 8 days.'",
      why: "False: a standard week has 7 days.",
    },
  },
  "2-0-3": {
    kids: {
      q: "🧩 Match each fact to YES or NO!",
      pairs: [
        ["The sun rises in the east", "YES"],
        ["10 is an odd number", "NO"],
        ["Ice is cold", "YES"],
        ["50 is bigger than 100", "NO"],
      ],
      why: "Every true/false fact has one clear answer: YES or NO!",
    },
    grown: {
      q: "🧪 Evaluate each predicate to YES (true) or NO (false).",
      pairs: [
        ["HTTP 200 signals success", "YES"],
        ["10 is an odd integer", "NO"],
        ["HTTPS encrypts traffic", "YES"],
        ["50 > 100", "NO"],
      ],
      why: "Each deterministic assertion resolves to a single Boolean truth value.",
    },
  },
  "2-0-4": {
    kids: {
      q: "💡 TRUE, YES, and ON are all names for the same 'go' signal in logic.",
      why: "Yep! Logic treats TRUE, YES, and ON as the same 1 value.",
    },
    grown: {
      q: "⚡ In digital logic, TRUE, YES, and HIGH (1) all represent the asserted Boolean state.",
      why: "All three map to binary 1 in Boolean algebra.",
    },
  },

  // Unit 3 · Lesson 1: NOT: the opposite
  "2-1-0": {
    kids: {
      q: "🚪 The treehouse door is OPEN. What does 'NOT open' mean?",
      options: ["YES", "NO"],
      why: "NOT flips it: open = YES, so NOT open = NO!",
    },
    grown: {
      q: "🔐 Feature flag `isMaintenance` is TRUE. What is `!isMaintenance` (NOT)?",
      options: ["YES", "NO"],
      why: "Logical negation flips TRUE (YES) to FALSE (NO).",
    },
  },
  "2-1-1": {
    kids: {
      q: "😴 If 'sleepy' is NO, then 'NOT sleepy' is YES.",
      why: "NOT flips NO into YES!",
    },
    grown: {
      q: "⚠️ If `hasErrors` is NO, then `NOT hasErrors` is YES.",
      why: "Negating false produces true.",
    },
  },
  "2-1-2": {
    kids: {
      q: "💡 Night-light puzzle! The bulb glows when switch A is NOT pressed. Light it up!",
      why: "NOT does the opposite: keep switch A OFF so the bulb turns ON!",
    },
    grown: {
      q: "🔌 Inverter gate (NOT): output is HIGH only when input A is LOW. Energize the output.",
      why: "A NOT gate inverts input A: A = 0 produces output = 1.",
    },
  },
  "2-1-3": {
    kids: {
      q: "🔄 Saying 'NOT (NOT YES)' gives you YES again.",
      why: "Flipping twice brings you right back where you started!",
    },
    grown: {
      q: "🔁 Double negation `!!true` evaluates back to TRUE.",
      why: "In Boolean logic, NOT(NOT x) ≡ x (involution).",
    },
  },
  "2-1-4": {
    kids: {
      q: "🎒 'Today is NOT a weekend' is TRUE. So is it a weekend?",
      options: ["Yes, weekend!", "No, school day"],
      why: "If 'NOT weekend' is TRUE, then weekend must be FALSE!",
    },
    grown: {
      q: "📅 `!isHoliday` evaluates to TRUE. What does that tell us about today?",
      options: ["It is a holiday", "It is a working day"],
      why: "NOT holiday = TRUE implies holiday = FALSE.",
    },
  },

  // Unit 3 · Lesson 2: AND: both must be true
  "2-2-0": {
    kids: {
      q: "🚲 You can ride bikes if helmet is ON AND rain has STOPPED. Helmet is on, but it's still raining. Ride?",
      why: "AND needs BOTH! Since it's still raining, the answer is NO.",
    },
    grown: {
      q: "🚀 Deploy proceeds if tests pass AND approval is granted. Tests pass, approval pending. Deploy?",
      why: "Conjunction (AND) requires both conditions true; missing approval blocks deployment.",
    },
  },
  "2-2-1": {
    kids: {
      q: "💡 Two switches in a row! Both A AND B must be ON for electricity to reach the bulb.",
      why: "In a line (series), both A and B need to be ON!",
    },
    grown: {
      q: "🔌 Series AND gate: current flows only when both A and B are closed. Energize the bulb.",
      why: "AND yields 1 strictly when A = 1 and B = 1.",
    },
  },
  "2-2-2": {
    kids: {
      q: "🍪 Cookies AND broccoli — wait: what is YES AND NO?",
      options: ["YES", "NO"],
      why: "AND only says YES when BOTH sides are YES!",
    },
    grown: {
      q: "⚙️ Evaluate the Boolean conjunction: `TRUE AND FALSE = ?`",
      options: ["YES", "NO"],
      why: "A single FALSE makes an AND expression FALSE (NO).",
    },
  },
  "2-2-3": {
    kids: {
      q: "🎮 Secret level unlocks if you have the Golden Key AND 100 coins. You have both! Unlock?",
      why: "Both parts are YES, so AND gives YES!",
    },
    grown: {
      q: "🔑 API access requires valid JWT AND active subscription. Both checks pass. Access granted?",
      why: "TRUE AND TRUE resolves to TRUE.",
    },
  },
  "2-2-4": {
    kids: {
      q: "💡 Series switches again! Keep the bulb OFF while leaving at least one switch ON.",
      why: "As long as one switch is OFF, the AND circuit stays OFF!",
    },
    grown: {
      q: "🔌 Series AND gate: keep the output LOW while holding at least one input HIGH.",
      why: "With A ≠ B (one HIGH, one LOW), A AND B evaluates to 0.",
    },
  },

  // Unit 3 · Lesson 3: OR: at least one
  "2-3-0": {
    kids: {
      q: "🎟️ Free sticker if you wear blue OR bring a drawing. Sam wears green, but brought a drawing. Sticker?",
      why: "OR only needs ONE part true! Bringing a drawing counts!",
    },
    grown: {
      q: "🛡️ Alert fires if CPU > 90% OR memory > 90%. CPU is 40%, memory is 95%. Does alert fire?",
      why: "Logical OR triggers when at least one operand is true.",
    },
  },
  "2-3-1": {
    kids: {
      q: "💡 Two paths side by side! Turn on A OR B (or both) to light the bulb.",
      why: "With parallel switches, turning on either A or B lights it up!",
    },
    grown: {
      q: "🔌 Parallel OR gate: supply voltage passes if A OR B is closed. Energize the output.",
      why: "OR outputs 1 whenever at least one input is 1.",
    },
  },
  "2-3-2": {
    kids: {
      q: "🤖 What is NO OR NO?",
      options: ["YES", "NO"],
      why: "If neither side is YES, OR gives NO!",
    },
    grown: {
      q: "⚙️ Evaluate `FALSE OR FALSE = ?`",
      options: ["YES", "NO"],
      why: "OR returns FALSE only when every input is FALSE.",
    },
  },
  "2-3-3": {
    kids: {
      q: "🎁 What is YES OR NO?",
      options: ["YES", "NO"],
      why: "Just one YES makes OR say YES!",
    },
    grown: {
      q: "⚙️ Evaluate `TRUE OR FALSE = ?`",
      options: ["YES", "NO"],
      why: "One TRUE operand suffices for logical OR to return TRUE.",
    },
  },
  "2-3-4": {
    kids: {
      q: "🥪 Lunch needs bread OR rotis. The kitchen has neither. Can you make lunch?",
      why: "Both choices are NO, so OR is NO!",
    },
    grown: {
      q: "💳 Payment succeeds if card balance OR wallet credit covers the bill. Neither has funds. Succeeds?",
      why: "FALSE OR FALSE evaluates to FALSE.",
    },
  },
};

export const DAILY_PUZZLE_ADAPTATIONS: Record<
  "kids" | "grown",
  DailyPuzzle[]
> = {
  kids: [
    { q: "🧱 Blocks: 2, 6, 12, 20, 30, ? ", answer: "42" },
    { q: "🪀 Yo-yo + spin top = ₹110, yo-yo is ₹100 more. Spin top?", answer: "₹5" },
    { q: "🪄 Move one stick: 5 + 7 = 2", answer: "9 − 7 = 2" },
    { q: "🐰 Bunny hops: 1, 1, 2, 3, 5, 8, ?", answer: "13" },
    { q: "🤖 NOT (NO AND YES) = ?", answer: "YES" },
    { q: "✋ How many high-fives if 4 friends each high-five once?", answer: "6" },
    { q: "🕒 Clock shows 3:00. Corner angle between the hands?", answer: "90°" },
  ],
  grown: [
    { q: "📈 Second-order sequence: 2, 6, 12, 20, 30, ? ", answer: "42" },
    { q: "💼 Laptop + sleeve = ₹110k, laptop costs ₹100k more. Sleeve?", answer: "₹5k" },
    { q: "🧩 Move one matchstick: 5 + 7 = 2", answer: "9 − 7 = 2" },
    { q: "🌀 Fibonacci growth: 1, 1, 2, 3, 5, 8, ?", answer: "13" },
    { q: "⚙️ NAND gate: NOT (FALSE AND TRUE) = ?", answer: "YES" },
    { q: "🔗 Full mesh links among 4 microservices?", answer: "6" },
    { q: "📐 Analog dial at 3:00. Angle between hour and minute hands?", answer: "90°" },
  ],
};
