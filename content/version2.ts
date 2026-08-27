export const v2Config = {
  brandName: "Recovery PT & Wellness",
  clinicianName: "Payal Patel, PT",
  clinicianTitle: "Physical Therapist",
  email: "recovery@recoveryptwellness.com",
  domain: "https://recoveryptwellness.com",
  primaryCTA: "Request an Appointment",
  secondaryCTA: "Explore Services",
  appointmentSubject: "Appointment Request — Recovery PT & Wellness",
  appointmentBody: `Hello Recovery PT & Wellness,

I would like to request an appointment.

Name:
Preferred contact method:
Preferred day/time:
City:

Thank you.`,
  serviceAreas: ["McKinney", "Princeton", "Allen", "North Texas"],
} as const;

export const v2Hero = {
  eyebrow: "PERSONALIZED PHYSICAL THERAPY & WELLNESS",
  headline: "Move better. Feel stronger. Get back to what matters.",
  supportingCopy:
    "Individualized, evidence-informed physical therapy designed around your goals, your movement, and the life you want to get back to.",
  serviceAreaLine:
    "Serving McKinney, Princeton, Allen and surrounding North Texas communities.",
  notSureText: "Not sure where to start? Reach out and we'll help you understand the next step.",
};

export const v2TrustItems = [
  { label: "Licensed Physical Therapist", icon: "shield" },
  { label: "Individualized Care", icon: "user" },
  { label: "Evidence-Informed Approach", icon: "book" },
  { label: "Rehabilitation Experience Across the U.S. & Canada", icon: "globe" },
] as const;

export const v2GoalCards = [
  {
    title: "Move With Less Limitation",
    description:
      "General orthopedic conditions, persistent pain and everyday movement challenges.",
    icon: "movement",
  },
  {
    title: "Recover & Rebuild",
    description:
      "Post-operative rehabilitation, injury recovery and progressive strengthening.",
    icon: "recover",
  },
  {
    title: "Return to What You Love",
    description:
      "Sports, recreation, work, family activities and long-term wellness.",
    icon: "return",
  },
] as const;

export const v2ServiceCategories = [
  {
    category: "Rehabilitation & Recovery",
    services: [
      {
        title: "Orthopedic Rehabilitation",
        description:
          "Individualized rehabilitation for musculoskeletal conditions involving muscles, joints, tendons, the spine and extremities.",
      },
      {
        title: "Post-Operative Rehabilitation",
        description:
          "Progressive rehabilitation following orthopedic procedures with emphasis on mobility, strength, function and return to meaningful activity.",
      },
      {
        title: "Chronic Pain Management",
        description:
          "Education, movement and graded activity strategies designed to improve confidence, function, activity tolerance and self-management.",
      },
      {
        title: "Sports Injury Rehabilitation",
        description:
          "Progressive exercise and functional rehabilitation designed to support return to recreational and athletic activities.",
      },
      {
        title: "Vestibular Rehabilitation",
        description:
          "Individualized rehabilitation for dizziness, balance limitations, motion sensitivity and vestibular-related concerns.",
      },
      {
        title: "TMJ Rehabilitation",
        description:
          "Physical therapy strategies addressing jaw mobility, surrounding muscle function, movement and related functional limitations.",
      },
    ],
  },
  {
    category: "Clinical Techniques & Wellness",
    services: [
      {
        title: "Manual Therapy",
        description:
          "Hands-on techniques combined with movement and active rehabilitation to address mobility, comfort and functional limitations.",
      },
      {
        title: "Dry Needling",
        description:
          "When clinically appropriate, dry needling may be incorporated as one component of a broader rehabilitation plan addressing pain, mobility and movement limitations.",
      },
      {
        title: "Wellness Management",
        description:
          "Movement, strength, mobility, activity and lifestyle education designed to support long-term physical function and healthy living.",
      },
    ],
  },
] as const;

export const v2About = {
  heading: "Care That Starts With Listening",
  meetLine: "Meet Payal Patel, PT",
  bioParagraph:
    "Payal believes physical therapy should help you understand your body\u2014not make you afraid of it. Her approach combines clinical reasoning, movement, education and individualized rehabilitation to help patients work toward meaningful goals with greater confidence.",
  professionalParagraph:
    "Her rehabilitation experience spans clinical practice in Texas, New York and Ontario, with experience in orthopedic rehabilitation, therapeutic exercise, manual therapy, balance training, mobility and functional rehabilitation.",
  credentials: [
    "Physical Therapist",
    "Bachelor of Physiotherapy",
    "Fitness & Health Promotion",
    "U.S. & Canada Rehabilitation Experience",
  ],
};

export const v2WhyChoose = {
  heading: "More Than a List of Exercises",
  intro:
    "Good rehabilitation should make sense. You should understand what you\u2019re working on, why it matters, and how it connects to the things you want to do.",
  values: [
    {
      title: "Individualized",
      description: "Your goals and circumstances guide the plan.",
      icon: "target",
    },
    {
      title: "Evidence-Informed",
      description:
        "Recommendations combine current evidence, clinical reasoning and individual context.",
      icon: "evidence",
    },
    {
      title: "Practical",
      description: "Rehabilitation should work within real life.",
      icon: "practical",
    },
    {
      title: "Empowering",
      description:
        "The goal is greater confidence and independence, not unnecessary fear or dependency.",
      icon: "empowering",
    },
  ],
};

export const v2Approach = {
  heading: "A Clear Path Forward",
  steps: [
    {
      number: "01",
      title: "Understand",
      description:
        "Listen to the person\u2019s history, goals, concerns and movement needs.",
    },
    {
      number: "02",
      title: "Build",
      description:
        "Create an individualized rehabilitation approach using education, exercise, movement and appropriate treatment techniques.",
    },
    {
      number: "03",
      title: "Progress",
      description:
        "Adapt the plan as capacity and goals change.",
    },
  ],
};

export const v2Experience = {
  heading: "Experience You Can Feel Confident In",
  intro: "Clinical rehabilitation experience across Texas, New York and Ontario.",
  locations: [
    {
      region: "Texas",
      description: "Current outpatient physical therapy experience.",
    },
    {
      region: "New York",
      description: "Physical therapy and rehabilitation experience.",
    },
    {
      region: "Canada",
      description: "Earlier physiotherapy and rehabilitation experience.",
    },
  ],
  education: [
    "Bachelor of Physiotherapy \u2014 SumanDeep Vidyapeeth",
    "Fitness & Health Promotion \u2014 Humber College",
  ],
};

export const v2Mission = {
  label: "OUR PURPOSE",
  quote:
    "Helping busy adults understand pain, move with confidence, and build stronger, healthier lives.",
  supporting:
    "Recovery PT & Wellness was created around a simple idea: people deserve clear, practical and trustworthy guidance about their bodies and their recovery.",
};

export const v2FAQ = [
  {
    question: "Do I need a referral for physical therapy?",
    answer:
      "In Texas, physical therapists can evaluate and treat patients without a physician referral under direct access laws. However, some insurance plans may require a referral for coverage. Contact your insurance provider to verify your specific benefits.",
  },
  {
    question: "What should I expect during my first visit?",
    answer:
      "Your first visit will include a thorough evaluation of your movement, strength, flexibility and functional abilities. We will discuss your goals, concerns and medical history to create an individualized rehabilitation plan.",
  },
  {
    question: "Is dry needling appropriate for everyone?",
    answer:
      "Dry needling is not appropriate for everyone. It is one tool that may be used when clinically indicated as part of a broader treatment plan. Your therapist will discuss whether it may be appropriate based on your individual evaluation.",
  },
  {
    question: "Do you offer wellness services?",
    answer:
      "Yes. Wellness services focus on movement, strength, mobility and lifestyle education designed to support long-term physical function and healthy living.",
  },
  {
    question: "Can you diagnose or treat me through the website or social media?",
    answer:
      "No. Information provided on this website and social media is for educational purposes only and does not constitute medical advice, diagnosis or treatment. An individual evaluation is required for personalized care.",
  },
  {
    question: "What areas do you serve?",
    answer:
      "Recovery PT & Wellness serves McKinney, Princeton, Allen and surrounding North Texas communities.",
  },
];

export const v2FinalCTA = {
  heading: "Ready to Start Moving Forward?",
  supporting:
    "Request an appointment with Recovery PT & Wellness and take the first step toward a rehabilitation plan built around you.",
  questionsText: "Questions first?",
  emailDisclaimer:
    "Please do not include sensitive medical information in ordinary email.",
};
