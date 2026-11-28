import type { QuestionAdaptation } from "../types/curriculum";

export const ADAPTATIONS_PART_2: Record<
  string,
  { kids: QuestionAdaptation; grown: QuestionAdaptation }
> = {
  // Unit 4 · Lesson 0: If … then
  "3-0-0": {
    kids: {
      q: "🚦 Rule: IF the crosswalk light is red THEN freeze! The light is red. What do you do?",
      options: ["Run", "Freeze", "Jump"],
      why: "The IF part is true, so you follow the THEN rule: freeze!",
    },
    grown: {
      q: "🚦 Rule: IF status === 429 (rate limited) THEN back off. Server returns 429. Action?",
      options: ["Retry immediately", "Back off", "Drop auth"],
      why: "The guard condition holds, so the THEN branch executes.",
    },
  },
  "3-0-1": {
    kids: {
      q: "🍨 Rule: IF vanilla is finished THEN scoop chocolate. Vanilla IS available. What do you get?",
      options: ["Chocolate", "Rule skipped: vanilla scoop"],
      why: "Vanilla isn't finished, so the IF rule doesn't trigger — vanilla it is!",
    },
    grown: {
      q: "🗄️ Rule: IF primary cache misses THEN query replica. Cache hits. What happens?",
      options: ["Query replica", "Rule skipped: return cached value"],
      why: "Since the condition is false, the THEN action does not execute.",
    },
  },
  "3-0-2": {
    kids: {
      q: "🔋 IF tablet battery < 20% THEN plug in charger. Battery is at 15%. Plug in?",
      why: "15 is less than 20, so YES — time to charge!",
    },
    grown: {
      q: "📱 IF disk free space < 20% THEN page on-call. Free space is 15%. Alert fired?",
      why: "15 < 20 evaluates to TRUE, triggering the alert.",
    },
  },
  "3-0-3": {
    kids: {
      q: "🎒 Rule: IF it is Sunday THEN no school. Today is Monday, so there is definitely school.",
      why: "Watch out! The rule only tells us about Sunday — Monday could still be a holiday!",
    },
    grown: {
      q: "⚖️ Rule: IF server crashes THEN alert fires. The server did NOT crash today, so we know for sure no alert fired.",
      why: "False (inverse fallacy): the rule says nothing about other causes. An alert could still fire for high latency or disk usage.",
    },
  },
  "3-0-4": {
    kids: {
      q: "🤖 Put the robot's rule steps in order!",
      steps: ["Look at the clue", "Is it YES?", "Do the THEN move", "Keep going"],
      why: "Check first, act only if YES, then move on!",
    },
    grown: {
      q: "⚙️ Order the execution flow of a single `if` conditional.",
      steps: ["Evaluate predicate", "Branch on truth value", "Execute THEN block", "Continue control flow"],
      why: "Conditionals always evaluate before branching and resuming execution.",
    },
  },

  // Unit 4 · Lesson 1: If … else chains
  "3-1-0": {
    kids: {
      q: "🌟 Sticker tiers: 90+ = Gold, 75–89 = Silver, 50–74 = Bronze, under 50 = Try again. Score 82?",
      options: ["Gold", "Silver", "Bronze", "Try again"],
      why: "82 is between 75 and 89, so you earn Silver!",
    },
    grown: {
      q: "💳 Credit tiers: 90+ = Prime, 75–89 = Plus, 50–74 = Standard, <50 = Review. Score 82?",
      options: ["Prime", "Plus", "Standard", "Review"],
      why: "82 misses 90+ and matches the 75–89 band: Plus.",
    },
  },
  "3-1-1": {
    kids: {
      q: "Same sticker rules (75–89 = Silver, 50–74 = Bronze, <50 = Try again). Score 50?",
      options: ["Silver", "Bronze", "Try again"],
      why: "50 is right on the edge of 50–74, so Bronze!",
    },
    grown: {
      q: "Same tier rules (75–89 = Plus, 50–74 = Standard, <50 = Review). Score 50?",
      options: ["Plus", "Standard", "Review"],
      why: "Boundary value 50 falls in the inclusive 50–74 band: Standard.",
    },
  },
  "3-1-2": {
    kids: {
      q: "🎮 IF coins > 200 THEN unlock Rocket ELSE use Skateboard. You have 120 coins. Ride?",
      options: ["Rocket", "Skateboard"],
      why: "120 isn't over 200, so the ELSE choice runs: Skateboard!",
    },
    grown: {
      q: "📶 IF monthly usage > 2 GB THEN throttle ELSE full bandwidth. Used 1.2 GB. Speed?",
      options: ["Throttled", "Full bandwidth"],
      why: "1.2 > 2 is false, routing execution to the ELSE branch.",
    },
  },
  "3-1-3": {
    kids: {
      q: "🏆 Order the checks from highest to lowest so 95 gets Gold!",
      steps: ["Is score ≥ 90? → Gold", "Else is score ≥ 75? → Silver", "Else is score ≥ 50? → Bronze", "Else → Try again"],
      why: "Check the biggest prize first so 95 doesn't stop early at 50+!",
    },
    grown: {
      q: "🪜 Order the `if / else if` chain so a 95 lands in the top band (strictest first).",
      steps: ["score ≥ 90 → Tier A", "else score ≥ 75 → Tier B", "else score ≥ 50 → Tier C", "else → Reject"],
      why: "Ordered descending thresholds ensure the highest matching band wins.",
    },
  },
  "3-1-4": {
    kids: {
      q: "🛤️ In an if-else chain, two different branches can run at the same time for one number.",
      why: "Nope! Only the first matching branch runs, then it stops.",
    },
    grown: {
      q: "🔀 In a mutually exclusive `if / else if` chain, multiple branches can execute for one input.",
      why: "False: evaluation short-circuits at the first true branch.",
    },
  },

  // Unit 4 · Lesson 2: Combining rules
  "3-2-0": {
    kids: {
      q: "🎠 Free ride if (under 12 OR wearing a cape) AND it's a weekday. Kid wears a cape on Saturday. Free?",
      why: "Cape is YES, but Saturday is NOT a weekday — AND needs both!",
    },
    grown: {
      q: "🏢 Lounge entry if (founder OR partner) AND weekday. A founder visits Saturday. Entry?",
      why: "Weekday is FALSE, so `(TRUE) AND FALSE` evaluates to FALSE.",
    },
  },
  "3-2-1": {
    kids: {
      q: "🏰 Castle gate opens if you have a map OR a password, AND NOT a dragon! Map, no dragon. Open?",
      why: "Map = YES, NOT dragon = YES → YES AND YES = Open!",
    },
    grown: {
      q: "🛂 Gate passes if (API key OR OAuth token) AND NOT revoked. Valid token, not revoked. Pass?",
      why: "(FALSE OR TRUE) AND TRUE evaluates to TRUE.",
    },
  },
  "3-2-2": {
    kids: {
      q: "🤖 What is NOT (YES AND NO)?",
      options: ["YES", "NO"],
      why: "Inside first: YES AND NO = NO. Flip it with NOT → YES!",
    },
    grown: {
      q: "⚙️ Evaluate `!(TRUE && FALSE)` (NAND):",
      options: ["YES", "NO"],
      why: "TRUE && FALSE is FALSE; negating yields TRUE (YES).",
    },
  },
  "3-2-3": {
    kids: {
      q: "🧩 What is (YES OR NO) AND NO?",
      options: ["YES", "NO"],
      why: "YES OR NO = YES, then YES AND NO = NO!",
    },
    grown: {
      q: "⚙️ Evaluate `(TRUE || FALSE) && FALSE`:",
      options: ["YES", "NO"],
      why: "TRUE || FALSE reduces to TRUE, and TRUE && FALSE reduces to FALSE (NO).",
    },
  },
  "3-2-4": {
    kids: {
      q: "🎩 'NOT (pizza OR pasta)' means the exact same as 'NOT pizza AND NOT pasta'.",
      why: "Yes! Saying you want neither A nor B means no A and no B.",
    },
    grown: {
      q: "📐 De Morgan's equivalence: `!(A || B)` is logically identical to `!A && !B`.",
      why: "True: negating a disjunction equals the conjunction of negated terms.",
    },
  },

  // Unit 4 · Lesson 3: Truth tables
  "3-3-0": {
    kids: {
      q: "💡 Fill the table for two switches in a row (A AND B).",
      why: "AND only lights up in the top row when both A and B are Yes!",
    },
    grown: {
      q: "📊 Complete the 2-input AND truth table for series switches A and B.",
      why: "AND outputs Yes exclusively when A = Yes and B = Yes.",
    },
  },
  "3-3-1": {
    kids: {
      q: "💡 Fill the table for two side-by-side switches (A OR B).",
      why: "OR stays No only in the bottom row when both switches are No!",
    },
    grown: {
      q: "📊 Complete the 2-input OR truth table for parallel switches A and B.",
      why: "OR outputs No exclusively when A = No and B = No.",
    },
  },
  "3-3-2": {
    kids: {
      q: "🔌 With 2 switches (each ON or OFF), how many total combos can you make?",
      why: "2 choices × 2 choices = 4 combos!",
    },
    grown: {
      q: "🔢 How many distinct input rows exist in a 2-variable Boolean truth table?",
      why: "2² = 4 input combinations.",
    },
  },
  "3-3-3": {
    kids: {
      q: "🔌 With 3 switches, how many ON/OFF combos can you make?",
      why: "2 × 2 × 2 = 8 combos!",
    },
    grown: {
      q: "🔢 How many rows are needed for a 3-variable truth table?",
      why: "2³ = 8 distinct combinations.",
    },
  },
  "3-3-4": {
    kids: {
      q: "📋 A truth table shows every single possible switch combo so nothing gets missed.",
      why: "Yes! Checking every row proves your rule works 100% of the time.",
    },
    grown: {
      q: "✅ A complete truth table exhaustively enumerates all 2ⁿ input states.",
      why: "True: exhaustive enumeration formally verifies a Boolean function.",
    },
  },

  // Unit 5 · Lesson 0: Bill splitting
  "4-0-0": {
    kids: {
      q: "🍕 Giant pizza costs ₹840, shared equally by 4 friends. How much does each pay?",
      why: "840 ÷ 4 = ₹210 each!",
    },
    grown: {
      q: "🍽️ Team lunch totals ₹840 split evenly across 4 attendees. Per-person cost?",
      why: "840 ÷ 4 = 210 per person.",
    },
  },
  "4-0-1": {
    kids: {
      q: "🧁 Cupcake box is ₹600 plus ₹60 delivery, split among 3 kids. Each pays?",
      why: "(600 + 60) ÷ 3 = 660 ÷ 3 = ₹220!",
    },
    grown: {
      q: "🧾 Dinner subtotal is ₹600 plus ₹60 service charge, split 3 ways. Each share?",
      why: "(600 + 60) ÷ 3 = 220.",
    },
  },
  "4-0-2": {
    kids: {
      q: "🖍️ You hand the shopkeeper ₹500 for a ₹365 art kit. How much change do you get back?",
      why: "500 − 365 = ₹135 change!",
    },
    grown: {
      q: "💵 Cash payment of ₹500 against a ₹365 invoice. Expected change?",
      why: "500 − 365 = 135.",
    },
  },
  "4-0-3": {
    kids: {
      q: "🍿 5 friends buy movie tickets at ₹180 each. Total cost?",
      options: ["₹800", "₹900", "₹950", "₹850"],
      why: "180 × 5 = ₹900!",
    },
    grown: {
      q: "🎟️ 5 conference passes billed at ₹180 each. Total expense?",
      options: ["₹800", "₹900", "₹950", "₹850"],
      why: "5 × 180 = 900.",
    },
  },
  "4-0-4": {
    kids: {
      q: "🤝 Mia paid ₹300 for snacks and Noah paid ₹100. They want to split equally. How much should Noah give Mia?",
      why: "Total is 400, so each owes 200. Noah only paid 100, so he gives Mia ₹100!",
    },
    grown: {
      q: "💳 Alice fronted ₹300 and Bob fronted ₹100 on a shared expense. Settlement owed by Bob to Alice?",
      why: "Total ₹400 implies ₹200 each; Bob settles the ₹100 shortfall with Alice.",
    },
  },

  // Unit 5 · Lesson 1: Trap questions
  "4-1-0": {
    kids: {
      q: "🪀 A kite and a spool cost ₹110 together. The kite costs ₹100 more than the spool. How much is the spool?",
      why: "Spool ₹5 + Kite ₹105 = ₹110 (and 105 − 5 = 100). ₹10 is a tricky trap!",
    },
    grown: {
      q: "💼 A workstation and dock cost ₹110k combined. The workstation is ₹100k more than the dock. Dock price (in k)?",
      why: "5 + 105 = 110 and 105 − 5 = 100. (₹10k would make the difference only ₹90k.)",
    },
  },
  "4-1-1": {
    kids: {
      q: "🤖 5 toy robots wrap 5 gifts in 5 minutes. How many minutes for 100 robots to wrap 100 gifts?",
      why: "Each robot takes 5 minutes for 1 gift — so 100 robots working together still take 5 minutes!",
    },
    grown: {
      q: "⚙️ 5 parallel workers process 5 jobs in 5 minutes. Minutes for 100 workers to process 100 jobs?",
      why: "Per-worker throughput is 1 job per 5 minutes, so parallelizing 100 jobs takes 5 minutes.",
    },
  },
  "4-1-2": {
    kids: {
      q: "🪷 Magic lily pads double in size every day and fill the pond on day 48. Which day was it half full?",
      why: "Because it doubles each day, the day right before day 48 (day 47) was half full!",
    },
    grown: {
      q: "📈 A viral cache doubles daily and hits 100% capacity on day 48. On which day was it at 50%?",
      why: "Doubling daily means capacity was half of day 48 on day 47.",
    },
  },
  "4-1-3": {
    kids: {
      q: "🏃 If you pass the runner in 2nd place in a race, you are now in 1st place!",
      why: "Tricky! Passing the 2nd-place runner puts you in 2nd place, not 1st.",
    },
    grown: {
      q: "🏎️ Overtaking the 2nd-place competitor places you in 1st place.",
      why: "False: you assume the position you passed — 2nd place.",
    },
  },
  "4-1-4": {
    kids: {
      q: "📅 How many months of the year have 28 days?",
      why: "All 12 months! Every month has at least 28 days.",
    },
    grown: {
      q: "🗓️ How many months in a calendar year contain 28 days?",
      why: "All 12 months have at least 28 days.",
    },
  },

  // Unit 5 · Lesson 2: Counting choices
  "4-2-0": {
    kids: {
      q: "🧢 3 cool hats and 2 pairs of sneakers. How many different hat + sneaker combos?",
      why: "Each of the 3 hats pairs with 2 sneakers: 3 × 2 = 6 combos!",
    },
    grown: {
      q: "🧪 Test matrix: 3 browsers × 2 operating systems. How many total configurations?",
      why: "Cartesian product: 3 × 2 = 6 configurations.",
    },
  },
  "4-2-1": {
    kids: {
      q: "🍨 Sundae bar: 2 ice cream scoops, 3 sauces, 2 sprinkles (pick 1 of each). How many sundaes?",
      why: "2 × 3 × 2 = 12 delicious sundaes!",
    },
    grown: {
      q: "🛠️ Build variants: 2 regions × 3 instance sizes × 2 OS images. Total combinations?",
      why: "2 × 3 × 2 = 12 distinct combinations.",
    },
  },
  "4-2-2": {
    kids: {
      q: "🔒 Your bike lock has 2 dials, each with digits 0–9. How many secret codes exist?",
      why: "10 choices × 10 choices = 100 codes (00 to 99)!",
    },
    grown: {
      q: "🔢 How many distinct 2-digit decimal PIN codes (00–99) exist?",
      why: "10 × 10 = 100 combinations.",
    },
  },
  "4-2-3": {
    kids: {
      q: "📸 In how many ways can 3 best friends stand side-by-side for a photo?",
      why: "3 choices for spot 1 × 2 for spot 2 × 1 for spot 3 = 6 ways!",
    },
    grown: {
      q: "🔀 How many distinct permutations exist for 3 prioritized tasks?",
      why: "3! = 3 × 2 × 1 = 6 orderings.",
    },
  },
  "4-2-4": {
    kids: {
      q: "👕 Adding 1 extra T-shirt to 3 T-shirts and 2 shorts creates 2 brand new outfits.",
      why: "Yes! That new T-shirt pairs with each of the 2 pairs of shorts.",
    },
    grown: {
      q: "🧪 Adding 1 browser to a (3 browsers × 2 OS) test matrix adds exactly 2 test runs.",
      why: "True: the new browser pairs with each of the 2 existing OS environments.",
    },
  },

  // Unit 5 · Lesson 3: Groups and overlaps
  "4-3-0": {
    kids: {
      q: "🎨 Sort the classmates into Art Club, Robotics, Both, or Neither!",
      labels: ["Art Club", "Robotics"],
      items: [
        ["Ravi: only Art", "left"],
        ["Meena: only Robotics", "right"],
        ["Arjun: both clubs", "both"],
        ["Sana: neither club", "neither"],
      ],
      why: "The overlap holds kids in both clubs; Neither holds kids outside both circles!",
    },
    grown: {
      q: "👥 Partition engineers by skill: Frontend, Backend, Both (Full-stack), or Neither.",
      labels: ["Frontend", "Backend"],
      items: [
        ["Ravi: Frontend only", "left"],
        ["Meena: Backend only", "right"],
        ["Arjun: Both", "both"],
        ["Sana: Neither", "neither"],
      ],
      why: "Set intersection captures members in both groups; complement sits outside.",
    },
  },
  "4-3-1": {
    kids: {
      q: "⚽ 10 kids play soccer, 6 play basketball, and 4 play BOTH. How many kids play at least one?",
      why: "10 + 6 − 4 = 12 kids! Subtract the 4 so you don't count them twice.",
    },
    grown: {
      q: "📊 10 accounts use Analytics, 6 use Billing, 4 use BOTH. Total accounts using at least one?",
      why: "Inclusion–exclusion: |A ∪ B| = 10 + 6 − 4 = 12.",
    },
  },
  "4-3-2": {
    kids: {
      q: "🏫 Class of 30: 18 take Music, 15 take Painting, 8 take both. How many take neither?",
      why: "At least one = 18 + 15 − 8 = 25, so neither = 30 − 25 = 5 kids!",
    },
    grown: {
      q: "🏢 Org of 30: 18 speak Python, 15 speak Go, 8 speak both. How many speak neither?",
      why: "|A ∪ B| = 18 + 15 − 8 = 25, leaving 30 − 25 = 5.",
    },
  },
  "4-3-3": {
    kids: {
      q: "⭕ 'Likes soccer AND basketball' belongs in which spot of the Venn diagram?",
      options: ["Left only", "Right only", "The overlap", "Outside"],
      why: "AND means in both circles at the same time — the overlap!",
    },
    grown: {
      q: "⭕ Which Venn region corresponds to `A ∩ B` (A AND B)?",
      options: ["A only", "B only", "The intersection overlap", "Universal complement"],
      why: "Conjunction maps strictly to the overlapping intersection.",
    },
  },
  "4-3-4": {
    kids: {
      q: "⭕ 'Plays soccer OR basketball' covers…",
      options: ["Only the overlap", "Both circles together", "Only outside"],
      why: "OR means anywhere inside either circle!",
    },
    grown: {
      q: "⭕ Which region corresponds to `A ∪ B` (A OR B)?",
      options: ["Intersection only", "Union of both circles", "Complement only"],
      why: "Inclusive OR covers the full union of both sets.",
    },
  },

  // Unit 6 · Lesson 0: Steps in order
  "5-0-0": {
    kids: {
      q: "🍋 Make fresh lemonade!",
      steps: ["Slice the lemon", "Squeeze juice into glass", "Add water and sugar", "Stir well", "Add ice cubes"],
      why: "An algorithm is just clear steps in the exact right order!",
    },
    grown: {
      q: "☕ Brew pour-over coffee in the right sequence.",
      steps: ["Boil water", "Grind coffee beans", "Rinse paper filter", "Pour water slowly", "Serve into mug"],
      why: "Ordered algorithms ensure each step receives the right input state.",
    },
  },
  "5-0-1": {
    kids: {
      q: "🎬 Order the steps to watch a movie at the cinema.",
      steps: ["Open ticket app", "Pick the movie", "Choose theater & showtime", "Pick your seats", "Pay", "Show QR at gate"],
      why: "You can't pick seats before picking the movie and showtime!",
    },
    grown: {
      q: "✈️ Order an end-to-end flight booking flow.",
      steps: ["Open booking portal", "Enter origin & destination", "Select dates & flight", "Enter passenger info", "Authorize payment", "Receive boarding pass"],
      why: "Each stage requires validated state from earlier stages.",
    },
  },
  "5-0-2": {
    kids: {
      q: "📱 Order the steps to send a voice note to Grandma.",
      steps: ["Unlock tablet", "Open chat app", "Pick Grandma's chat", "Hold mic & speak"],
      why: "Each step unlocks the next one!",
    },
    grown: {
      q: "🔐 Order the steps to SSH into a remote server.",
      steps: ["Open terminal", "Load SSH key", "Specify user & host", "Open shell session"],
      why: "Each command depends on the preceding setup step.",
    },
  },
  "5-0-3": {
    kids: {
      q: "🛒 Swapping 'Pay at counter' and 'Put items in basket' still works fine.",
      why: "Nope! How would the cashier know what you're buying before you pick it?",
    },
    grown: {
      q: "💳 Swapping 'Charge card' and 'Calculate cart total' in checkout preserves correctness.",
      why: "False: payment requires knowing the finalized cart total first.",
    },
  },
  "5-0-4": {
    kids: {
      q: "📝 What makes a recipe or instruction super easy for a robot to follow?",
      options: ["Guessy and short", "Clear, ordered, and complete", "Just the last step"],
      why: "Robots need clear, ordered, and complete steps!",
    },
    grown: {
      q: "📐 What defines a sound, executable algorithm?",
      options: ["Ambiguous and brief", "Clear, ordered, and complete", "Terminal step only"],
      why: "Deterministic execution requires unambiguous, ordered, and complete steps.",
    },
  },

  // Unit 6 · Lesson 1: Repeat until
  "5-1-0": {
    kids: {
      q: "🫧 'Keep blowing UNTIL the bubble pops.' When do you stop?",
      options: ["After 1 breath", "When the bubble pops", "Never"],
      why: "A repeat-until loop stops the instant its goal becomes YES!",
    },
    grown: {
      q: "🔄 `'Poll status UNTIL job.done === true.'` When does polling terminate?",
      options: ["After 1 poll", "When job.done becomes true", "Never"],
      why: "A post-test `until` loop exits as soon as its termination predicate holds.",
    },
  },
  "5-1-1": {
    kids: {
      q: "🏊 Swim 400 m laps UNTIL you reach 2,000 m. How many laps?",
      why: "400 × 5 = 2,000 m — 5 laps!",
    },
    grown: {
      q: "📦 Transfer 400 MB chunks UNTIL 2,000 MB are uploaded. How many chunks?",
      why: "2000 ÷ 400 = 5 chunks.",
    },
  },
  "5-1-2": {
    kids: {
      q: "🐷 Piggy bank starts at ₹0. Add ₹50 every day UNTIL you have ₹300. How many days?",
      why: "50 × 6 = 300 — 6 days!",
    },
    grown: {
      q: "💳 Start at ₹0, transfer ₹50/day UNTIL balance reaches ₹300. Days required?",
      why: "300 ÷ 50 = 6 days.",
    },
  },
  "5-1-3": {
    kids: {
      q: "♾️ 'Keep jumping UNTIL 2 + 2 = 5' will stop eventually.",
      why: "Never! 2 + 2 is never 5, so that loop runs forever. Always check your stop rule!",
    },
    grown: {
      q: "♾️ A loop structured as `repeat ... until (2 + 2 === 5)` will eventually terminate.",
      why: "False: an unsatisfiable exit condition creates an infinite loop.",
    },
  },
  "5-1-4": {
    kids: {
      q: "🚀 Count down out loud from 10 down to 1. How many numbers do you say?",
      why: "10, 9, 8, 7, 6, 5, 4, 3, 2, 1 — that's 10 numbers!",
    },
    grown: {
      q: "🔢 Iterate `i` from 10 down to 1 inclusive, logging each value. Total log lines?",
      why: "Inclusive range [10..1] executes 10 iterations.",
    },
  },

  // Unit 6 · Lesson 2: Find the bug
  "5-2-0": {
    kids: {
      q: "🍨 Sundae steps: 1 Grab bowl, 2 Eat ice cream, 3 Scoop ice cream, 4 Add syrup. Which step is in the wrong spot?",
      options: ["Grab bowl", "Eat ice cream", "Scoop ice cream", "Add syrup"],
      why: "You can't eat the ice cream before scooping it! 'Eat' belongs at the end.",
    },
    grown: {
      q: "🏧 Auth flow: 1 Insert card, 2 Dispense cash, 3 Verify PIN, 4 Validate amount. Buggy step?",
      options: ["Insert card", "Dispense cash", "Verify PIN", "Validate amount"],
      why: "Dispensing cash prior to PIN verification violates security preconditions.",
    },
  },
  "5-2-1": {
    kids: {
      q: "🥣 Cereal steps: Grab bowl, Eat with spoon, Pour cereal, Pour milk. What's the bug?",
      options: ["Eat is too early", "Grab bowl is wrong", "Milk is missing", "No bug"],
      why: "Eating before pouring cereal and milk leaves you with an empty spoon!",
    },
    grown: {
      q: "🧪 Pipeline steps: Checkout code, Publish artifact, Run tests, Build binary. Bug?",
      options: ["Publish is too early", "Checkout is wrong", "Build is missing", "No bug"],
      why: "Publishing before building and testing ships unverified code.",
    },
  },
  "5-2-2": {
    kids: {
      q: "🎢 Ride rule: 'IF height > 120 cm THEN ride.' A kid who is exactly 120 cm gets blocked. Fix?",
      options: ["height > 119", "height ≥ 120", "height < 120", "No fix needed"],
      why: "Use ≥ 120 so 120 cm counts too! Edges matter.",
    },
    grown: {
      q: "⚖️ Policy: 'IF age > 18 THEN eligible.' An 18-year-old is wrongly rejected. Fix?",
      options: ["age > 17", "age ≥ 18", "age < 18", "No fix needed"],
      why: "Inclusive boundary condition requires `age >= 18`.",
    },
  },
  "5-2-3": {
    kids: {
      q: "🐞 'Start at ₹0, add ₹10 UNTIL total = ₹55' stops neatly at ₹55.",
      why: "Bug! 10, 20, 30, 40, 50, 60 — it jumps right past 55 and loops forever! Use 'total ≥ 55'.",
    },
    grown: {
      q: "🐞 `'for (let x = 0; x !== 55; x += 10)'` terminates cleanly.",
      why: "False: stepping by 10 skips 55 (50 → 60), causing an infinite loop. Use `< 55` / `>= 55`.",
    },
  },
  "5-2-4": {
    kids: {
      q: "🌱 Fix the order to grow a sunflower!",
      steps: ["Dig a small hole", "Drop the seed in", "Cover with soil", "Water it"],
      why: "Debugging means spotting what's out of place and putting it in order!",
    },
    grown: {
      q: "🐛 Order the database migration steps safely.",
      steps: ["Create snapshot backup", "Apply schema migration", "Verify row integrity", "Route live traffic"],
      why: "Debugging workflows ensures preconditions precede irreversible actions.",
    },
  },

  // Unit 6 · Lesson 3: Boss challenge
  "5-3-0": {
    kids: {
      q: "🐉 Dragon level! 3, 7, 13, 21, 31, ? — what comes next?",
      why: "Jumps are +4, +6, +8, +10, so next jump is +12 → 43!",
    },
    grown: {
      q: "🏆 Final challenge: 3, 7, 13, 21, 31, ? — next value?",
      why: "Second-order increment +2 (+4, +6, +8, +10, +12) gives 31 + 12 = 43.",
    },
  },
  "5-3-1": {
    kids: {
      q: "🧠 Boss check: NOT (YES OR NO) AND YES = YES",
      why: "YES OR NO = YES → NOT YES = NO → NO AND YES = NO!",
    },
    grown: {
      q: "⚙️ Evaluate `!(TRUE || FALSE) && TRUE === TRUE`:",
      why: "False: `TRUE || FALSE` is TRUE, `!TRUE` is FALSE, and `FALSE && TRUE` is FALSE.",
    },
  },
  "5-3-2": {
    kids: {
      q: "💡 Parallel switches! Turn the bulb OFF completely.",
      why: "For OR, the bulb turns OFF only when BOTH switches are OFF!",
    },
    grown: {
      q: "🔌 Parallel OR gate: drive the output LOW.",
      why: "OR outputs LOW only when both A and B are LOW.",
    },
  },
  "5-3-3": {
    kids: {
      q: "🦸 Hero gear: 4 capes × 3 masks × 2 boots. How many hero outfits?",
      why: "4 × 3 × 2 = 24 awesome outfits!",
    },
    grown: {
      q: "🧩 Deployment matrix: 4 services × 3 environments × 2 architectures. Total targets?",
      why: "4 × 3 × 2 = 24 combinations.",
    },
  },
  "5-3-4": {
    kids: {
      q: "🌤️ IF raining THEN take umbrella ELSE take sun cap. Today is sunny. You grab…",
      options: ["Umbrella", "Sun cap", "Both"],
      why: "It's sunny, so 'raining' is NO — you run the ELSE branch and grab your sun cap!",
    },
    grown: {
      q: "🚦 IF peakLoad THEN route to cluster ELSE route to primary. Load is normal. Target?",
      options: ["Cluster", "Primary", "Both"],
      why: "Condition `peakLoad` is false, so control takes the ELSE branch to Primary.",
    },
  },
};
