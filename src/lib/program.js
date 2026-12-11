/**
 * The Starting From Zero programme — a 30-day financial bootcamp.
 * Content lives here so the classroom is data, not markup.
 * Nothing here promises a financial outcome; every day is optional.
 */
export const PROGRAM = {
  id: "starting-from-zero",
  title: "Starting From Zero",
  subtitle: "A 30-day financial bootcamp",
  line: "Building financial stability through self-understanding, accessible systems, and small, sustainable actions.",
  promise: "Small enough to start. Accessible enough to repeat. Flexible enough to sustain.",
  disclaimer:
    "This is general financial education, not individualized financial, legal, or tax advice. For debt, legal, tax, or crisis situations, qualified help is worth seeking.",
  permissions: [
    "Skip any day.",
    "Repeat a day as often as you need.",
    "Pause indefinitely.",
    "Change the order of the activities.",
    "Complete only part of an activity.",
    "Return without explaining your absence.",
    "Begin again without starting over.",
  ],
  weeks: [
    {
      n: 1,
      title: "Financial Safety and Self-Understanding",
      line: "Understanding where you are without judging how you arrived there.",
      first: 1,
      last: 7,
    },
    {
      n: 2,
      title: "Financial Foundations and Resource Awareness",
      line: "Making money understandable before trying to make it manageable.",
      first: 8,
      last: 14,
    },
    {
      n: 3,
      title: "Income Exploration and Idea Activation",
      line: "Exploring what could become possible without requiring immediate investment.",
      first: 15,
      last: 21,
    },
    {
      n: 4,
      title: "Financial Systems and Sustainable Stability",
      line: "Creating support structures that do not depend on constant motivation.",
      first: 22,
      last: 28,
    },
    {
      n: 5,
      title: "Integration: Your Next Chapter",
      line: "Turning awareness into a direction you can return to.",
      first: 29,
      last: 30,
    },
  ],
  days: [
    {
      n: 1,
      week: 1,
      title: "Give Yourself a Starting Point",
      minutes: "10 minutes",
      purpose: "To identify what financial stability would mean to you personally.",
      intro: [
        "Financial stability does not have to mean wealth. It might mean knowing where your next meal will come from, keeping the electricity connected, or being able to open a bill without becoming overwhelmed.",
      ],
      activity: {
        title: "Define your version of stability",
        text: "You might finish this sentence: “If money felt more manageable, my everyday life would feel…” One word or sentence is enough.",
        options: [
          "More predictable",
          "Less frightening",
          "More independent",
          "More secure",
          "Less exhausting",
          "More spacious",
        ],
      },
      lowEnergy: "Choose one word that describes how you would like your financial life to feel.",
      complete: "You have identified something you would like to move toward.",
    },
    {
      n: 2,
      week: 1,
      title: "Recognize Your Financial Emotions",
      minutes: "10–15 minutes",
      purpose: "To understand the emotional experience surrounding money.",
      intro: [
        "Money can become associated with uncertainty, conflict, survival, disappointment, control, or shame.",
        "Your emotional response to money may affect how accessible financial tasks feel.",
      ],
      activity: {
        title: "Name your money feelings",
        text: "You might imagine receiving a bill, checking your available money, or discussing finances. What feelings appear? There is no requirement to explore where those feelings originated.",
        options: [
          "Fear",
          "Confusion",
          "Anger",
          "Embarrassment",
          "Numbness",
          "Frustration",
          "Something else entirely",
        ],
      },
      lowEnergy: "Name one feeling you experience around money.",
      complete: "You have acknowledged an emotion without requiring yourself to change it.",
    },
    {
      n: 3,
      week: 1,
      title: "Separate Your Circumstances From Your Identity",
      minutes: "10 minutes",
      purpose:
        "To practice describing financial difficulties without turning them into judgments about yourself.",
      intro: [
        "There is a difference between experiencing a financial problem and defining yourself by that problem.",
      ],
      activity: {
        title: "Rephrase one financial judgment",
        text: "You might choose a statement you sometimes think about yourself and replace it with a description of your actual circumstances. The replacement does not have to feel positive. It only needs to be more accurate.",
        examples: [
          "“I'm terrible with money.” becomes “I find financial organization difficult when I am overwhelmed.”",
          "“I never finish anything.” becomes “I have ideas that may need smaller and more accessible starting points.”",
        ],
      },
      lowEnergy:
        "Try the sentence: “My financial circumstances are not a complete description of who I am.”",
      complete: "You have practiced one more neutral description.",
    },
    {
      n: 4,
      week: 1,
      title: "Understand Your Financial Friction",
      minutes: "15 minutes",
      purpose: "To identify what makes money tasks difficult.",
      intro: [
        "Financial friction means anything that makes a money-related activity harder to begin, understand, or complete.",
      ],
      activity: {
        title: "Identify one barrier",
        text: "Think of a financial task you have been avoiding. Rather than completing that task today, consider what makes it difficult. Perhaps the obstacle is not the task itself but the number of steps required to reach it.",
        options: [
          "Too many decisions",
          "Complicated websites",
          "Difficulty understanding numbers",
          "Fear of discovering bad news",
          "Remembering deadlines",
          "Unpredictable income",
          "Difficulty making phone calls",
          "Lack of transportation or childcare",
          "Physical or emotional exhaustion",
        ],
      },
      lowEnergy: "Complete the sentence: “Money tasks become harder for me when…”",
      complete: "You have identified one barrier.",
    },
    {
      n: 5,
      week: 1,
      title: "Identify Your Immediate Needs",
      minutes: "10–20 minutes",
      purpose:
        "To recognize what needs protection before focusing on long-term financial goals.",
      intro: [
        "When basic needs are uncertain, traditional budgeting advice may not be useful.",
      ],
      activity: {
        title: "Identify your most important current need",
        text: "Choose the need that currently feels most urgent. You do not have to calculate its cost or resolve it today.",
        options: [
          "Food",
          "Housing",
          "Electricity and water",
          "Medication or healthcare",
          "Transportation",
          "Communication access",
          "Personal safety",
          "Essential care for dependents",
        ],
        note: "If there is an immediate threat to your health, housing, food access, or personal safety, seeking appropriate assistance may take priority over this bootcamp.",
      },
      lowEnergy: "Name one essential need.",
      complete: "You know what currently deserves your attention first.",
    },
    {
      n: 6,
      week: 1,
      title: "Recognize What You Already Have",
      minutes: "15 minutes",
      purpose: "To expand your understanding of resources beyond money.",
      intro: [
        "Starting with no money does not necessarily mean having no resources. Some resources may be limited or unavailable, and recognizing them does not erase financial hardship.",
      ],
      activity: {
        title: "Identify one available resource",
        text: "Only include resources that are genuinely accessible and safe for you to use.",
        options: [
          "A skill",
          "Knowledge from lived experience",
          "A supportive person",
          "Access to a library",
          "Internet access",
          "Existing benefits",
          "A community organization",
          "An item you already own",
          "Previous work or creative experience",
        ],
      },
      lowEnergy: "Identify one thing, ability, or connection you can currently access.",
      complete: "You have recognized a resource, however small.",
    },
    {
      n: 7,
      week: 1,
      title: "Discover Your Preferred Support Style",
      minutes: "10 minutes",
      purpose: "To understand what makes financial tasks more accessible to you.",
      intro: [
        "An accommodation is an adjustment that makes an activity easier to access or complete.",
        "Working alongside another person while completing your own task is sometimes called body doubling. You can explore it if it feels supportive and is available to you.",
      ],
      activity: {
        title: "Choose one accommodation",
        text: "You might prefer one of these.",
        options: [
          "Hearing information read aloud",
          "Working beside someone you trust",
          "Using fewer numbers at once",
          "Having predictable routines",
          "Speaking instead of writing",
          "Working without background noise",
          "Having someone explain unfamiliar language",
          "Completing activities in shorter sections",
        ],
      },
      lowEnergy:
        "Choose whether you generally prefer seeing, hearing, saying, or doing information.",
      complete: "You have identified one way to make future activities easier.",
    },
    {
      n: 8,
      week: 2,
      title: "Understand What Money You Can Access",
      minutes: "10–15 minutes",
      purpose: "To establish a realistic financial starting point.",
      intro: [
        "A financial snapshot is a picture of your current financial circumstances at one moment. You may use exact amounts, estimates, or words such as “none,” “some,” or “unknown.”",
        "Money that belongs to someone else or is not yet available does not need to be included. Restricted benefits may only be usable for certain purchases.",
      ],
      activity: {
        title: "Create a simple money snapshot",
        text: "Consider whether you currently have access to cash, money in an account, available benefits, or other money you can safely and legally use. If your available amount is zero, zero is a complete and valid answer.",
        options: ["Cash", "Money in an account", "Available benefits", "Other money I can safely use"],
      },
      lowEnergy:
        "Identify whether you currently have money available, no money available, or are unsure.",
      complete: "You have acknowledged your current starting point.",
    },
    {
      n: 9,
      week: 2,
      title: "Understand Income",
      minutes: "10 minutes",
      purpose:
        "To understand the different ways financial resources may enter your life.",
      intro: [
        "Income generally means money you receive from sources such as work, business activities, or other payments.",
        "Benefits and assistance may follow different rules and may not count as income in every legal or financial situation.",
      ],
      activity: {
        title: "Identify your current income pattern",
        text: "You do not need to calculate a monthly average.",
        options: [
          "No current income",
          "Regular employment income",
          "Occasional payments",
          "Self-employment income",
          "Government benefits",
          "Support from another person",
          "Multiple unpredictable sources",
        ],
      },
      lowEnergy: "Choose the description that best fits: none, regular, irregular, or uncertain.",
      complete: "You understand your present income pattern.",
    },
    {
      n: 10,
      week: 2,
      title: "Understand Expenses",
      minutes: "10–15 minutes",
      purpose: "To make financial obligations easier to recognize.",
      intro: [
        "An expense is money spent or owed for something. Expenses may be essential, flexible, occasional, or connected to an existing obligation.",
      ],
      activity: {
        title: "Identify one recurring expense",
        text: "A recurring expense is something that becomes due repeatedly. You might identify its name without determining its exact amount. If someone else currently covers your expenses, you may identify one essential cost involved in your everyday life.",
        options: [
          "Rent",
          "Electricity",
          "Phone service",
          "Insurance",
          "Transportation",
          "Medication",
        ],
      },
      lowEnergy: "Name one thing that requires money regularly.",
      complete: "You have recognized one expense.",
    },
    {
      n: 11,
      week: 2,
      title: "Understand Cash Flow",
      minutes: "15 minutes",
      purpose: "To understand why the timing of money matters.",
      intro: [
        "Cash flow describes when money becomes available and when it needs to be spent.",
        "Someone may have enough income over an entire month but still experience difficulty because a bill becomes due before their income arrives.",
      ],
      activity: {
        title: "Notice one timing relationship",
        text: "Consider one upcoming or recurring expense and whether money is expected to become available before or after it becomes due. No calculations are necessary.",
        options: [
          "Before",
          "After",
          "At approximately the same time",
          "No money is currently expected",
          "I do not know",
        ],
      },
      lowEnergy:
        "Identify whether your financial timing currently feels predictable or unpredictable.",
      complete: "You have recognized one timing pattern or uncertainty.",
    },
    {
      n: 12,
      week: 2,
      title: "Explore Financial Assistance",
      minutes: "15–20 minutes",
      purpose:
        "To recognize that financial stability can include accessing existing support.",
      intro: [
        "Financial assistance may include food support, housing assistance, healthcare coverage, disability-related support, utility assistance, transportation services, or community resources. Availability and eligibility vary by location and individual circumstances.",
      ],
      activity: {
        title: "Identify one possible assistance category",
        text: "Choose a category that relates to your immediate needs. If information is accessible, you could identify one organization that provides information about that type of assistance. There is no requirement to apply today.",
        options: [
          "Food support",
          "Housing assistance",
          "Healthcare coverage",
          "Disability-related support",
          "Utility assistance",
          "Transportation services",
          "Community resources",
        ],
      },
      lowEnergy:
        "Finish the sentence: “Support with ______ would make my situation more manageable.”",
      complete: "You have identified one possible area of assistance.",
    },
    {
      n: 13,
      week: 2,
      title: "Understand Banking Without Requiring a Bank Account",
      minutes: "15 minutes",
      purpose: "To understand basic financial storage and access options.",
      intro: [
        "A checking account is generally used for receiving and spending money. A savings account is generally intended to hold money for future use.",
        "A debit card usually allows spending from available account funds. A credit card generally allows borrowing money that must be repaid. Cash and some prepaid cards provide other ways to hold or access funds, although their fees and protections can differ.",
      ],
      activity: {
        title: "Identify one financial access need",
        text: "Consider what you would need from a way of storing or accessing money. You do not need to open an account or choose a provider.",
        options: [
          "No monthly fee",
          "No minimum balance",
          "Accessible customer service",
          "Privacy and security",
          "A convenient way to receive payments",
          "Protection against unauthorized access",
          "Physical access to cash",
        ],
      },
      lowEnergy:
        "Choose one feature that would make accessing money easier or safer for you.",
      complete: "You have identified one financial access preference.",
    },
    {
      n: 14,
      week: 2,
      title: "Create a Financial Home Base",
      minutes: "10–20 minutes",
      purpose: "To reduce the effort required to find financial information.",
      intro: [
        "A financial home base is one designated place where important money information can be kept or found.",
      ],
      activity: {
        title: "Choose your home base",
        text: "Avoid keeping passwords, security codes, or sensitive identification information in an unsecured location. If another person monitors or controls your finances, choose an option that does not compromise your safety.",
        options: [
          "An existing notebook",
          "An envelope",
          "A folder",
          "A note on your phone",
          "A private email folder",
          "A secure document you already have access to",
        ],
        note: "If no storage option is currently available, you might choose where future information could live.",
      },
      lowEnergy:
        "Decide on one place where you would like financial information to belong.",
      complete: "You have chosen a location. Organizing documents is not required.",
    },
    {
      n: 15,
      week: 3,
      title: "Recognize Your Skills",
      minutes: "15 minutes",
      purpose:
        "To identify abilities that may be useful in future income opportunities.",
      intro: [
        "A skill does not have to come from formal employment, education, or certification. You may have developed skills through caregiving, hobbies, personal projects, volunteering, problem-solving, or lived experience.",
      ],
      activity: {
        title: "Identify one existing ability",
        text: "You do not need to be an expert. Some activities require qualifications before they can be offered professionally.",
        options: [
          "Writing",
          "Organizing information",
          "Cooking",
          "Photography",
          "Research",
          "Teaching",
          "Designing",
          "Cleaning",
          "Making things",
          "Supporting others",
          "Technology",
          "Solving practical problems",
        ],
      },
      lowEnergy: "Name one thing you know how to do.",
      complete: "You have recognized an existing ability.",
    },
    {
      n: 16,
      week: 3,
      title: "Understand Your Capacity",
      minutes: "10–15 minutes",
      purpose: "To distinguish what you can do from what you can sustainably do.",
      intro: [
        "Capacity means the time, energy, attention, and other resources available to you. Your capacity may change throughout the day, week, or month.",
      ],
      activity: {
        title: "Identify one sustainable work condition",
        text: "You may also recognize that paid work is not currently accessible to you. That is a valid answer.",
        options: [
          "Short periods of focused work",
          "Working independently",
          "Flexible hours",
          "Predictable assignments",
          "Limited social interaction",
          "Written communication",
          "Creative work",
          "Low sensory stimulation",
          "Physical movement",
          "Working from home",
        ],
      },
      lowEnergy: "Complete the sentence: “Work feels more manageable when…”",
      complete: "You have identified one condition that supports your capacity.",
    },
    {
      n: 17,
      week: 3,
      title: "Identify a Possible Income Pathway",
      minutes: "15–20 minutes",
      purpose: "To explore potential income sources without committing to one.",
      intro: [
        "An income pathway is a possible route through which you could receive money. It might involve employment, freelance work, selling an existing item, providing a service, or accessing support for which you may qualify.",
        "Freelance work means completing paid assignments for clients rather than necessarily working as a regular employee.",
      ],
      activity: {
        title: "Choose one pathway to explore",
        text: "Consider an option that might fit your current resources and capacity. No application, purchase, or commitment is required.",
        options: [
          "An accessible part-time position",
          "Remote administrative assistance",
          "A creative service using existing skills",
          "Selling an item you already own and can safely part with",
          "Exploring training or employment support",
          "Investigating benefits eligibility",
        ],
      },
      lowEnergy: "Identify one possibility you would be willing to learn more about.",
      complete: "You have selected one potential direction.",
    },
    {
      n: 18,
      week: 3,
      title: "Create an Idea Parking Lot",
      minutes: "15 minutes",
      purpose:
        "To give your ideas somewhere to exist without demanding immediate action.",
      intro: [
        "An idea parking lot is a place where ideas can be saved for future consideration. You do not need to pursue every idea simply because it is interesting or promising.",
      ],
      activity: {
        title: "Park your ideas",
        text: "Name the projects, business concepts, services, or creative opportunities currently competing for your attention. They can remain unfinished. They do not need business plans, names, websites, or detailed strategies.",
        note: "If writing is inaccessible, mentally acknowledge the ideas and designate them as future possibilities.",
      },
      lowEnergy:
        "Choose one idea that you are giving yourself permission to revisit later.",
      complete: "At least one idea no longer requires your immediate attention.",
    },
    {
      n: 19,
      week: 3,
      title: "Make One Idea Smaller",
      minutes: "15–20 minutes",
      purpose: "To turn a broad idea into an accessible possibility.",
      intro: [
        "A small-scale test is a limited way of exploring an idea before committing substantial time, energy, or money.",
      ],
      activity: {
        title: "Create the smallest useful version of one idea",
        text: "You do not need to perform the test today.",
        examples: [
          "Instead of building a photography business, explore one type of photography service.",
          "Instead of creating an entire course, explain one concept.",
          "Instead of opening an online store, identify one item you could sell.",
          "Instead of applying for ten jobs, identify one suitable job category.",
        ],
      },
      lowEnergy: "Finish the sentence: “The smallest version of this idea could be…”",
      complete: "Your idea has a smaller and more manageable form.",
    },
    {
      n: 20,
      week: 3,
      title: "Explore the Real Cost of an Opportunity",
      minutes: "15 minutes",
      purpose:
        "To distinguish a genuinely accessible opportunity from one that requires resources you do not currently have.",
      intro: ["Not every opportunity advertised as free is free to participate in."],
      activity: {
        title: "Examine one possible hidden cost",
        text: "Consider whether an opportunity might require any of these. You may also consider whether receiving additional income could affect existing benefits. Benefit rules vary — an official benefits specialist may be able to clarify reporting requirements before you commit.",
        options: [
          "Equipment",
          "Transportation",
          "Childcare",
          "Internet access",
          "Training or licensing",
          "Platform fees",
          "Materials",
          "Significant unpaid time",
          "Energy beyond your present capacity",
        ],
      },
      lowEnergy:
        "Ask yourself: “What would I need to have before I could realistically do this?”",
      complete: "You have identified one requirement or uncertainty.",
    },
    {
      n: 21,
      week: 3,
      title: "Define One Next Action",
      minutes: "10–15 minutes",
      purpose: "To bridge the space between having an idea and knowing how to begin.",
      intro: [
        "Defining the action is today's activity. Completing it can happen another time.",
      ],
      activity: {
        title: "Choose one future action",
        text: "Choose something that does not require spending money.",
        options: [
          "Drafting a short description of a service",
          "Looking at one job description",
          "Asking someone a question",
          "Identifying one free learning resource",
          "Gathering an existing example of your work",
          "Finding contact information for an assistance program",
        ],
      },
      lowEnergy: "Say: “My possible next step is…”",
      complete: "You know one thing you could do next.",
    },
    {
      n: 22,
      week: 4,
      title: "Understand Financial Priorities",
      minutes: "15 minutes",
      purpose:
        "To recognize that financial decisions involve protecting different needs.",
      intro: [
        "Financial priorities are the needs and obligations that deserve attention according to your individual circumstances. Immediate food, shelter, medication, and safety needs may be particularly important.",
        "Some legal obligations or overdue bills may also have serious consequences that require qualified guidance.",
      ],
      activity: {
        title: "Identify one financial priority",
        text: "Imagine that a small amount of money became available. What would you need to consider first? This is an exploration, not an instruction about how you must spend future money.",
        options: [
          "Food",
          "Transportation",
          "An overdue utility bill",
          "Medication",
          "Another essential expense",
        ],
      },
      lowEnergy: "Name one need you would like to protect financially.",
      complete: "You have identified one priority.",
    },
    {
      n: 23,
      week: 4,
      title: "Create a Flexible Spending Plan",
      minutes: "15–20 minutes",
      purpose:
        "To understand budgeting without requiring percentages, complicated calculations, or existing income.",
      intro: [
        "A budget is a plan for how available money may be used. A flexible budget can change as circumstances change.",
      ],
      activity: {
        title: "Explore three spending categories",
        text: "You do not need to assign dollar amounts. If you have no income, your spending plan can simply describe what would need attention if money became available.",
        options: [
          "Immediate needs — necessary for present safety and everyday functioning",
          "Upcoming obligations — things that may need attention soon",
          "Future possibilities — things you would like to fund when resources allow",
        ],
      },
      lowEnergy: "Identify one expense and the category it might belong to.",
      complete: "You have explored a way to organize potential spending.",
    },
    {
      n: 24,
      week: 4,
      title: "Understand Debt Without Shame",
      minutes: "15 minutes",
      purpose:
        "To understand what debt means without requiring immediate repayment.",
      intro: [
        "Debt is money that is owed. Interest is an additional cost that may be charged for borrowing money. A minimum payment is the smallest payment required under certain borrowing agreements, although making it may not prevent interest or reduce the balance quickly.",
      ],
      activity: {
        title: "Identify one debt-related question",
        text: "You do not need to contact a creditor, open a collection notice, or make a payment. If you have no debt, you might choose one question about borrowing money in the future.",
        options: [
          "How much do I owe?",
          "Who currently owns or collects the debt?",
          "Is the debt accurate?",
          "What happens if I cannot pay?",
          "Are there assistance or repayment options?",
          "Has interest been added?",
        ],
        note: "Debt disputes, lawsuits, and repayment decisions may require qualified financial or legal assistance.",
      },
      lowEnergy: "Acknowledge whether debt is present, absent, or uncertain.",
      complete: "You have identified one question or recognized your current debt situation.",
    },
    {
      n: 25,
      week: 4,
      title: "Understand Credit",
      minutes: "15 minutes",
      purpose: "To separate credit from income and financial identity.",
      intro: [
        "Credit generally refers to the ability to borrow money or receive something now under an agreement to pay later. A credit report is a record of certain borrowing and repayment information.",
        "Having limited credit history is not the same as having a history of missed payments. A credit limit is not additional income.",
      ],
      activity: {
        title: "Identify one thing you want to understand about credit",
        text: "There is no requirement to check your credit score, borrow money, or apply for a credit card.",
        options: [
          "Borrowing",
          "Interest",
          "Credit reports",
          "Repayment",
          "Credit limits",
          "Credit history",
        ],
      },
      lowEnergy:
        "Remember the distinction: credit is borrowed access to money, not earned income.",
      complete: "You understand one credit-related concept a little better.",
    },
    {
      n: 26,
      week: 4,
      title: "Understand Emergency Savings From Zero",
      minutes: "10–15 minutes",
      purpose: "To understand the purpose of savings without requiring money to save.",
      intro: [
        "Emergency savings are money reserved for unexpected essential expenses. A financial buffer is an amount of money that may help absorb a financial disruption.",
        "When your essential needs are not currently covered, setting money aside may be impossible or inappropriate.",
      ],
      activity: {
        title: "Identify what a future buffer could protect",
        text: "No money needs to be saved today. There is no mandatory savings amount.",
        options: [
          "Transportation to an appointment",
          "An unexpected prescription",
          "A necessary household item",
          "A small utility expense",
          "An urgent communication need",
        ],
      },
      lowEnergy:
        "Name one unexpected expense you would eventually like to be better prepared for.",
      complete: "You have identified a purpose for future savings.",
    },
    {
      n: 27,
      week: 4,
      title: "Design a Low-Maintenance Financial Routine",
      minutes: "15 minutes",
      purpose: "To reduce reliance on memory, motivation, and emotional readiness.",
      intro: [
        "Automation means arranging for something, such as a reminder or transfer, to happen automatically. Not every financial routine needs technology or automation.",
        "If your income is unpredictable, automatic payments or transfers may create problems when funds are unavailable. Reminders may be a more suitable option.",
      ],
      activity: {
        title: "Choose one financial check-in cue",
        text: "A cue is something that helps you remember an activity. A check-in could involve noticing what money is available or identifying one upcoming expense.",
        options: [
          "A particular day of the week",
          "Receiving income",
          "Making your morning drink",
          "An existing weekly routine",
          "A reminder on a device you already use",
        ],
      },
      lowEnergy:
        "Choose one moment in your existing routine when a financial check-in might fit.",
      complete: "You have identified a possible cue.",
    },
    {
      n: 28,
      week: 4,
      title: "Recognize Financial Safety Signals",
      minutes: "15 minutes",
      purpose: "To identify warning signs before entering a financial arrangement.",
      intro: [
        "Financial pressure can make urgent promises particularly appealing. Some opportunities may involve deception, hidden fees, coercion, or misleading claims.",
      ],
      activity: {
        title: "Choose one personal financial safety rule",
        text: "In situations involving financial abuse, personal safety may take priority over confronting someone or changing account access.",
        options: [
          "I can delay a decision when someone pressures me",
          "I can ask for written information before agreeing",
          "I can question promises of guaranteed income",
          "I can decline requests for passwords or security codes",
          "I can verify an organization independently",
          "I can ask about the full cost before accepting an offer",
          "I can seek confidential help when someone controls my access to money",
        ],
      },
      lowEnergy:
        "Choose the phrase: “I am allowed time to understand what I am agreeing to.”",
      complete: "You have identified one financial boundary.",
    },
    {
      n: 29,
      week: 5,
      title: "Create Your Minimum Viable Financial System",
      minutes: "20–25 minutes",
      purpose:
        "To bring together the simplest elements that support your current circumstances.",
      intro: [
        "A minimum viable system is the smallest version of a system that serves a useful purpose. It does not need to be complete, sophisticated, attractive, or permanent.",
      ],
      activity: {
        title: "Imagine your personal financial system",
        text: "You may leave any section blank. You do not need to have completed previous days to use this template.",
        options: [
          "My financial home base — where important information could live",
          "My current priority — the need or obligation that deserves attention",
          "My preferred accommodation — what helps financial activities feel accessible",
          "My check-in cue — when I might briefly look at my financial situation",
          "My possible next action — one manageable activity I could explore",
        ],
      },
      lowEnergy: "Choose just one element of your financial system.",
      complete: "You have identified at least one support structure you could return to.",
    },
    {
      n: 30,
      week: 5,
      title: "Define Your Next Financial Chapter",
      minutes: "15–20 minutes",
      purpose: "To leave the program with direction rather than pressure.",
      intro: [
        "You may have completed every activity, a handful of activities, or only this one. Your financial circumstances may have changed significantly, slightly, or not at all. There is no required result.",
      ],
      activity: {
        title: "Create one personal intention",
        text: "You might finish this sentence: “During the next chapter of my financial life, I would like to…” You might also decide that your next chapter requires rest, recovery, or additional support.",
        options: [
          "Understand my finances more clearly",
          "Explore one accessible income opportunity",
          "Seek assistance with essential needs",
          "Become more comfortable with financial information",
          "Develop a routine that supports my brain",
          "Understand my debt",
          "Create more financial independence",
          "Explore ways to make my existing abilities useful",
          "Continue learning without overwhelming myself",
        ],
      },
      lowEnergy: "Choose one word for your next chapter.",
      complete: "You have identified a direction you would like to explore.",
    },
  ],
  toolkit: [
    {
      title: "The low-capacity reset",
      text: "On days your usual routine is inaccessible, choose just one question:",
      steps: [
        "Is there an immediate essential need?",
        "Is something financially urgent?",
        "Is there support I could safely access?",
        "What is the smallest useful thing I could do?",
        "Would returning to this later be more appropriate?",
      ],
    },
    {
      title: "The 10-minute check-in",
      text: "Approximate answers are acceptable. Unknown answers are acceptable. Zero is an acceptable number.",
      steps: [
        "What is available?",
        "What needs attention?",
        "What is one possible next step?",
      ],
    },
    {
      title: "The idea-to-income filter",
      text: "Before committing to a new income idea, consider:",
      steps: [
        "Can I explore this without spending money?",
        "Does it fit my current capacity?",
        "Do I already have any of the necessary resources?",
        "Would someone genuinely benefit from what I offer?",
        "Are there legal, licensing, tax, or benefit considerations?",
        "Can I test a smaller version first?",
        "Would pursuing this compromise my safety or essential needs?",
      ],
    },
    {
      title: "The task breakdown method",
      text: "“Deal with the electricity bill” is really several actions: find the bill, identify the due date, understand the amount, check available funds, contact the provider. You might choose only one.",
      steps: ["Finding the bill can be its own activity.", "Understanding the due date can be another.", "Contacting the provider can happen separately."],
    },
  ],
};

export const PROGRAM_DAYS = PROGRAM.days;

export function dayByNumber(n) {
  return PROGRAM.days.find((day) => day.n === Number(n)) || null;
}

export function weekOf(n) {
  return PROGRAM.weeks.find((week) => Number(n) >= week.first && Number(n) <= week.last) || PROGRAM.weeks[0];
}