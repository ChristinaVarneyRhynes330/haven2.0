/**
 * The Learning Studio — micro-lessons for adults who need the idea to arrive
 * in a smaller container. Every lesson is 3–5 minutes, skippable, repeatable,
 * and never scored.
 */
export const TRACKS = [
  {
    id: "money",
    title: "Money without shame",
    blurb: "Feelings, bills, and a check-in you can actually do.",
    tone: "rose",
  },
  {
    id: "starting",
    title: "Starting when you can't start",
    blurb: "Smaller versions, parked ideas, and re-entry.",
    tone: "plum",
  },
  {
    id: "capacity",
    title: "Capacity, not willpower",
    blurb: "Reading your energy and protecting it out loud.",
    tone: "sky",
  },
  {
    id: "systems",
    title: "Systems that stick",
    blurb: "Cues, home bases, and two-minute setups.",
    tone: "sage",
  },
];

export const LESSONS = [
  {
    id: "name-the-money-feeling",
    track: "money",
    title: "Name the money feeling",
    promise: "One question that makes a money task feel less like a verdict.",
    minutes: 4,
    programDay: 2,
    steps: [
      {
        kind: "idea",
        title: "The feeling arrives first",
        text: "A bill, a balance, a phone call — the reaction can land before you have read a single number.",
        bullets: [
          "Noticing the feeling is the whole skill here.",
          "You are not required to change it to move.",
        ],
      },
      {
        kind: "check",
        question: "Which of these is a feeling, rather than a judgment about you?",
        options: ["I'm bad with money", "Dread", "I should have sorted this out years ago"],
        answer: 1,
        right: "Yes. Dread is a feeling. It can be named without being argued with.",
        wrong: "That one is a judgment. Feelings are simpler: dread, numbness, anger, relief.",
      },
      {
        kind: "reveal",
        prompt: "So what do you do with it?",
        text: "Name it in one word, then pick the smallest next step. “Dread → open the envelope and read only the due date.” The feeling can stay; the task gets smaller.",
      },
      {
        kind: "reflect",
        prompt: "One word for what shows up around money right now.",
        placeholder: "Dread, numb, tired, curious…",
      },
      {
        kind: "takeaway",
        text: "Naming a feeling is a complete step. You don't have to fix it to move.",
      },
    ],
  },
  {
    id: "one-bill-one-step",
    track: "money",
    title: "One bill, one step",
    promise: "Why “deal with the bill” is never actually one task.",
    minutes: 5,
    programDay: 4,
    steps: [
      {
        kind: "idea",
        title: "A stack wearing one name",
        text: "“Deal with the bill” sounds like one thing. It is usually five, which is why it feels impossible to begin.",
      },
      {
        kind: "reveal",
        prompt: "The five hidden actions",
        text: "Find the bill. Find the due date. Read the amount. Check what money is available. Contact the provider if needed. Each one is its own task — and each one can be a whole day's win.",
      },
      {
        kind: "check",
        question: "You have four minutes and low energy. Which is a real first step?",
        options: [
          "Pay the whole bill",
          "Find the bill and note the due date",
          "Call the provider and explain everything",
        ],
        answer: 1,
        right: "Exactly. Small, finishable, and it makes the rest visible.",
        wrong: "That's the whole stack again. A first step should be finishable in the time you actually have.",
      },
      {
        kind: "reflect",
        prompt: "One money task you have been avoiding. What is its smallest first move?",
        placeholder: "Find the letter, screenshot the due date…",
      },
      {
        kind: "takeaway",
        text: "Finding the bill is a complete task. Understanding the due date is another.",
      },
    ],
  },
  {
    id: "ten-minute-check-in",
    track: "money",
    title: "The ten-minute check-in",
    promise: "A glance at your money, not an audit of your life.",
    minutes: 4,
    steps: [
      {
        kind: "idea",
        title: "A glance, not an audit",
        text: "Most money routines fail because they are designed for a version of you with an empty afternoon and no feelings about it.",
      },
      {
        kind: "reveal",
        prompt: "The three questions",
        text: "What is available? What needs attention? What is one possible next step? You can answer only one of them and still have done the check-in.",
      },
      {
        kind: "check",
        question: "Which answer is allowed in a check-in?",
        options: ["Only exact amounts", "“About forty, maybe”", "Approximate, unknown, or zero"],
        answer: 2,
        right: "All three are allowed. Approximate and unknown are real answers.",
        wrong: "Not quite. The check-in accepts approximate amounts, “unknown”, and zero.",
      },
      {
        kind: "reflect",
        prompt: "What would make a ten-minute check-in easier to start?",
        placeholder: "A cue, a quieter time, a notebook already open…",
      },
      {
        kind: "takeaway",
        text: "Ten minutes, three questions. One of them is enough.",
      },
    ],
  },
  {
    id: "the-smallest-version",
    track: "starting",
    title: "The smallest version",
    promise: "Shrink an idea until it can actually be started.",
    minutes: 5,
    programDay: 19,
    steps: [
      {
        kind: "idea",
        title: "Sized like the end, not the start",
        text: "Big ideas stall because the first version is imagined at full size — the shop, the audience, the website, all at once.",
      },
      {
        kind: "check",
        question: "“Open an online store” — which is the smallest useful version?",
        options: [
          "Build the full shop with photos and policies",
          "List one item you already own and could part with",
          "Learn e-commerce for three months first",
        ],
        answer: 1,
        right: "Yes. One item, one listing. No storefront needed yet.",
        wrong: "That's the whole thing again. Smallest means one action you could finish this week.",
      },
      {
        kind: "reveal",
        prompt: "The question that does the shrinking",
        text: "“What is the smallest version of this that would still teach me something?” Not the version that looks impressive — the version that answers one question.",
      },
      {
        kind: "reflect",
        prompt: "One idea you are carrying. Its smallest version could be…",
        placeholder: "One conversation, one listing, one paragraph…",
      },
      {
        kind: "takeaway",
        text: "You aren't committing to the idea. You're finding out whether it deserves more of you.",
      },
    ],
  },
  {
    id: "park-the-idea",
    track: "starting",
    title: "Park the idea, don't chase it",
    promise: "How to take an idea off your chest without taking it off the table.",
    minutes: 4,
    programDay: 18,
    steps: [
      {
        kind: "idea",
        title: "An idea is not a debt",
        text: "Ideas don't come due. But an unparked idea keeps asking for attention, which is its own kind of cost.",
      },
      {
        kind: "reveal",
        prompt: "What a parking lot is",
        text: "One list. No deadlines, no business plan, no name. “Parked” means decided-not-now — it is not the same as abandoned, and it is not a promise.",
      },
      {
        kind: "check",
        question: "What belongs in the parking lot?",
        options: [
          "Only ideas you will start this month",
          "Every idea currently competing for your attention",
          "Only finished plans",
        ],
        answer: 1,
        right: "Yes — park them all. Choosing later is still choosing.",
        wrong: "The parking lot is for the ideas that are already asking for attention, finished or not.",
      },
      {
        kind: "reflect",
        prompt: "One idea you are giving yourself permission to revisit later.",
        placeholder: "The newsletter, the course, the shop…",
      },
      {
        kind: "takeaway",
        text: "Parked is a decision. It takes the idea off your chest without taking it off the table.",
      },
    ],
  },
  {
    id: "re-entry-after-a-pause",
    track: "starting",
    title: "Re-entry after a pause",
    promise: "What to do when you come back three weeks later.",
    minutes: 4,
    steps: [
      {
        kind: "idea",
        title: "Interruptions are weather",
        text: "Stopping is not a character flaw and not a failure state. It is the normal weather of attention, energy, and life.",
      },
      {
        kind: "check",
        question: "You stopped three weeks ago. What is the re-entry move?",
        options: [
          "Catch up on everything you missed",
          "Start where you left off, with the smallest step",
          "Start the whole thing from the beginning",
        ],
        answer: 1,
        right: "Yes. There is no catch-up debt here.",
        wrong: "Catch-up is the trap. Re-entry means one small step from where you are.",
      },
      {
        kind: "reveal",
        prompt: "The re-entry note",
        text: "Three lines: where I stopped, what I decided, the next tiny step. Write it when you stop — it is a gift to the version of you who comes back.",
      },
      {
        kind: "reflect",
        prompt: "Where did you leave something unfinished?",
        placeholder: "A draft, a form, a conversation…",
      },
      {
        kind: "takeaway",
        text: "Returning is a skill. Practising it matters more than never stopping.",
      },
    ],
  },
  {
    id: "read-todays-capacity",
    track: "capacity",
    title: "Read today's capacity",
    promise: "Capacity is time, energy and attention — not willingness.",
    minutes: 4,
    programDay: 16,
    steps: [
      {
        kind: "idea",
        title: "Three ingredients, none of them moral",
        text: "Capacity changes hour to hour. Planning for yesterday's capacity is how a good plan turns into evidence against you.",
      },
      {
        kind: "check",
        question: "Which one is capacity?",
        options: ["How much you care", "How much you can actually do today", "How disciplined you are"],
        answer: 1,
        right: "Yes. Caring and capacity are separate, and capacity is allowed to be low.",
        wrong: "Capacity isn't effort or virtue. It is what is actually available today.",
      },
      {
        kind: "reveal",
        prompt: "The honest scale",
        text: "Very limited. Limited. Steady. High. Choosing “very limited” is information, not a verdict — and you can change it after lunch.",
      },
      {
        kind: "reflect",
        prompt: "Today's capacity, in one word.",
        placeholder: "Very limited, limited, steady, high…",
      },
      {
        kind: "takeaway",
        text: "Plan for the capacity you have, not the one you wish you had.",
      },
    ],
  },
  {
    id: "low-energy-day",
    track: "capacity",
    title: "Design a low-energy day",
    promise: "A smaller shape for a smaller day.",
    minutes: 4,
    steps: [
      {
        kind: "idea",
        title: "Still a shape, just smaller",
        text: "A low-energy day that has no structure tends to dissolve. Three blocks are enough to give it an outline.",
      },
      {
        kind: "reveal",
        prompt: "The three blocks",
        text: "Protect one essential need. Do one meaningful small thing. Leave a buffer for the transition between them — starting, stopping, and moving are tasks too.",
      },
      {
        kind: "check",
        question: "What does the buffer protect?",
        options: [
          "Extra productivity",
          "The space to start, stop and move between things",
          "Nothing — it's wasted time",
        ],
        answer: 1,
        right: "Yes. Transitions take capacity, so they get their own room.",
        wrong: "The buffer is for transitions. They are real, and they cost energy.",
      },
      {
        kind: "reflect",
        prompt: "One thing that would make tomorrow lighter.",
        placeholder: "Clothes out, one task only, a quieter morning…",
      },
      {
        kind: "takeaway",
        text: "A small day done is worth more than a full day planned.",
      },
    ],
  },
  {
    id: "saying-no",
    track: "capacity",
    title: "Saying no without a speech",
    promise: "Three lines that hold, without an explanation.",
    minutes: 4,
    steps: [
      {
        kind: "idea",
        title: "A boundary is a sentence",
        text: "You don't owe a justification to decline something you cannot carry. Over-explaining invites negotiation.",
      },
      {
        kind: "reveal",
        prompt: "Three lines that work",
        text: "“I can't take that on right now.” · “That doesn't fit what I have capacity for.” · “Let me check and come back to you” — then actually come back with an answer.",
      },
      {
        kind: "check",
        question: "Someone asks for a favour you can't do. Best first move?",
        options: [
          "Over-explain until they agree",
          "Say you'll check and answer later",
          "Say yes and hope",
        ],
        answer: 1,
        right: "Yes. It buys time without promising anything you can't carry.",
        wrong: "The first and third both cost you. “Let me check” keeps the decision yours.",
      },
      {
        kind: "reflect",
        prompt: "One thing you would like to decline, in one sentence.",
        placeholder: "I can't take that on right now…",
      },
      {
        kind: "takeaway",
        text: "A boundary is a sentence, not a negotiation.",
      },
    ],
  },
  {
    id: "one-cue-beats-one-reminder",
    track: "systems",
    title: "One cue beats one reminder",
    promise: "Attach the action to something that already happens.",
    minutes: 4,
    programDay: 27,
    steps: [
      {
        kind: "idea",
        title: "Reminders compete; cues attach",
        text: "A reminder has to win against everything else in your day. A cue hangs off something that already happens without you deciding.",
      },
      {
        kind: "check",
        question: "Which one is a cue?",
        options: ["An alarm at 9am", "After I make my morning drink", "A sticky note somewhere"],
        answer: 1,
        right: "Yes — it rides an existing moment, so it survives a busy day.",
        wrong: "That is a reminder. Useful, but easier to dismiss. A cue attaches to something you already do.",
      },
      {
        kind: "reveal",
        prompt: "Pick the anchor",
        text: "Something daily, already reliable, and low-stakes: the kettle, the school run, the first sit-down after work. Then attach one small money check — not three.",
      },
      {
        kind: "reflect",
        prompt: "A daily moment you could attach one small check to.",
        placeholder: "After my first coffee…",
      },
      {
        kind: "takeaway",
        text: "One cue, one action. Two is a system nobody keeps.",
      },
    ],
  },
  {
    id: "a-home-for-everything",
    track: "systems",
    title: "A home for everything",
    promise: "Losing information is usually a placement problem.",
    minutes: 4,
    programDay: 14,
    steps: [
      {
        kind: "idea",
        title: "Not a memory problem",
        text: "Most “lost” paperwork was never given a place. The fix is a location, not a better memory.",
      },
      {
        kind: "reveal",
        prompt: "One home base",
        text: "A notebook, a folder, a phone note, a private email folder. What matters is that there is exactly one, and that you can reach it in a bad week.",
      },
      {
        kind: "check",
        question: "A letter about a bill arrives. What is the move?",
        options: [
          "Leave it where you opened it",
          "Put it in the home base, even unread",
          "Photograph it and forget it",
        ],
        answer: 1,
        right: "Yes. Placement first — reading it can be a separate task.",
        wrong: "Leaving it loose is how it disappears. Put it in the home base even if you don't read it yet.",
      },
      {
        kind: "reflect",
        prompt: "Where could your money information live?",
        placeholder: "A folder, a note, an envelope…",
      },
      {
        kind: "takeaway",
        text: "A home base turns “where is it?” into “it's in the usual place.”",
      },
    ],
  },
  {
    id: "two-minute-setup",
    track: "systems",
    title: "The two-minute setup",
    promise: "Lay out the start, not the whole task.",
    minutes: 5,
    steps: [
      {
        kind: "idea",
        title: "Starting is easier when the start is laid out",
        text: "The hardest part of a task is often the search, the decision, and the blank page — all of which can happen in advance.",
      },
      {
        kind: "check",
        question: "It is 10pm and tomorrow's task is a phone call. Best two-minute setup?",
        options: [
          "Rehearse the whole call",
          "Write the number, the one question, and when you'll call",
          "Set five alarms",
        ],
        answer: 1,
        right: "Yes. Tomorrow you only have to dial.",
        wrong: "Rehearsing is the task, and five alarms is noise. Write the number, the question, and the time.",
      },
      {
        kind: "reveal",
        prompt: "What a setup removes",
        text: "The search. The decision. The blank page. It doesn't remove the task — it removes the three things that were stopping you from starting it.",
      },
      {
        kind: "reflect",
        prompt: "One thing you could lay out tonight for tomorrow.",
        placeholder: "The number, the form, the shoes by the door…",
      },
      {
        kind: "takeaway",
        text: "Two minutes tonight can buy you the start tomorrow.",
      },
    ],
  },
];

export const LESSON_COUNT = LESSONS.length;

export function lessonById(id) {
  return LESSONS.find((lesson) => lesson.id === id) || null;
}

export function trackById(id) {
  return TRACKS.find((track) => track.id === id) || TRACKS[0];
}

export function lessonsInTrack(trackId) {
  return LESSONS.filter((lesson) => lesson.track === trackId);
}

export function stepText(step) {
  if (!step) return "";
  if (step.kind === "check") {
    return [step.question, ...step.options].join(". ");
  }
  return [step.title, step.text, step.prompt, step.placeholder].filter(Boolean).join(". ");
}