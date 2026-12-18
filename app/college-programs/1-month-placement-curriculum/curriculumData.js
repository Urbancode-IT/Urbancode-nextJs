export const curriculumPath = "/college-programs/1-month-placement-curriculum";
export const codingProblemsPath = `${curriculumPath}/coding-problems`;
export const aptitudePath = `${curriculumPath}/aptitude`;
export const technicalInterviewPath = `${curriculumPath}/technical-interview`;
export const studentOutcomesPath = `${curriculumPath}/student-outcomes`;

export const curriculumHero = {
  tags: ["Structured", "Practical", "Interview-Oriented"],
  title: "1-Month Placement Training Curriculum",
  subtitle: "Structured • Practical • Interview-Oriented Program",
  chips: [
    { label: "30 Days of Training", href: "#schedule" },
    { label: "100 Coding Problems", href: codingProblemsPath },
    { label: "100 Aptitude Questions", href: aptitudePath },
    { label: "100 Technical Questions", href: technicalInterviewPath },
  ],
};

export const curriculumFooter = {
  tagline:
    "A structured, practical, interview-oriented placement program across 30 days. It covers 100 coding problems, 100 aptitude questions, 100 technical questions, and a final mock placement round.",
  cta: "Explore College Programs",
  href: "/college-programs",
};

export const curriculumIntro = {
  lead: "The curriculum develops programming logic, quantitative aptitude and technical interview readiness through structured practice and placement-style assessments.",
  rest: "Coding problems are language-independent and may be practised in C, C++, Java, Python, JavaScript or another college-selected language.",
};

export const curriculumStats = [
  { value: "30", label: "Days of Training" },
  { value: "100", label: "Coding Problems" },
  { value: "100", label: "Aptitude Questions" },
  { value: "100", label: "Technical Questions" },
];

export const learnSlides = [
  {
    id: "learn",
    tab: "Learn",
    title: "Learn",
    body: "Concepts explained from first principles, then reinforced with guided practice so that every student can build logic independently.",
    main: "/images/college-programs/curriculum/hero.jpg",
    side: "/images/college-programs/curriculum/students.jpg",
    mainAlt: "Student learning on a laptop",
    sideAlt: "Students practising together",
  },
  {
    id: "practise",
    tab: "Practise",
    title: "Practise",
    body: "300 curated items — 100 coding problems, 100 aptitude questions and 100 technical interview questions — grouped by subtopic.",
    main: "/images/college-programs/curriculum/students.jpg",
    side: "/images/college-programs/curriculum/laptop.jpg",
    mainAlt: "Students practising together",
    sideAlt: "Student coding on a laptop",
  },
  {
    id: "perform",
    tab: "Perform",
    title: "Perform",
    body: "Timed tests, debugging drills, output prediction and a full mock placement drive ending with an HR interview round.",
    main: "/images/college-programs/curriculum/laptop.jpg",
    side: "/images/college-programs/curriculum/hero.jpg",
    mainAlt: "Student solving problems on a laptop",
    sideAlt: "Student working through a practice session",
  },
];

export const practiceRoutine = [
  { title: "Coding", flow: "Solve → Test → Debug → Explain" },
  { title: "Aptitude", flow: "Timed attempt → Check → Analyze" },
  { title: "Technical", flow: "Think → Answer → Feedback" },
];

export const allocationTables = [
  {
    id: "coding",
    label: "Coding",
    unit: "Problems",
    rows: [
      ["Basic Programming", 15],
      ["Number Problems", 15],
      ["Loops & Repetitive Logic", 5],
      ["Pattern Problems", 10],
      ["Array Problems", 20],
      ["String Problems", 15],
      ["Matrix Problems", 10],
      ["Advanced Problem Solving", 10],
    ],
  },
  {
    id: "aptitude",
    label: "Aptitude",
    unit: "Questions",
    rows: [
      ["Number System", 10],
      ["Percentages", 10],
      ["Profit, Loss & Discount", 10],
      ["Ratio & Average", 10],
      ["Time & Work", 10],
      ["Time, Speed & Distance", 10],
      ["Simple & Compound Interest", 10],
      ["Probability & Permutation", 10],
      ["Logical Reasoning & Verbal", 20],
    ],
  },
  {
    id: "technical",
    label: "Technical",
    unit: "Questions",
    rows: [
      ["Programming Fundamentals", 25],
      ["Arrays & Strings", 20],
      ["OOP Concepts", 20],
      ["Coding & Problem Solving", 15],
      ["Language-Independent Concepts", 10],
      ["Practical & Project Interview", 10],
    ],
  },
];

export const weekPlans = [
  {
    id: "week-1",
    title: "Week 1",
    days: "Days 1–7",
    coding: "Basic programming, number problems and loops (Q1–35)",
    aptitude: "Number system, percentages, profit & loss (Q1–30)",
    technical: "Programming fundamentals (Q1–25)",
    assessment: "Subtopic tests + daily debugging drill",
  },
  {
    id: "week-2",
    title: "Week 2",
    days: "Days 8–14",
    coding: "Patterns and array problems (Q36–65)",
    aptitude: "Ratio & average, time & work, speed (Q31–60)",
    technical: "Arrays & strings (Q26–45)",
    assessment: "Timed coding test + output prediction",
  },
  {
    id: "week-3",
    title: "Week 3",
    days: "Days 15–22",
    coding: "String and matrix problems (Q66–90)",
    aptitude: "Interest, probability, permutation (Q61–80)",
    technical: "OOP concepts (Q46–65)",
    assessment: "Timed aptitude test + solution explanation",
  },
  {
    id: "week-4",
    title: "Week 4",
    days: "Days 23–30",
    coding: "Advanced problem solving (Q91–100) + revision",
    aptitude: "Logical reasoning and verbal ability (Q81–100)",
    technical: "Problem solving, core concepts, project round (Q66–100)",
    assessment: "Full mock placement drive + feedback",
  },
];

export const mockRounds = [
  {
    n: "1",
    time: "60 min",
    title: "Aptitude Test",
    detail: "Accuracy and speed across quantitative, reasoning and verbal sections",
  },
  {
    n: "2",
    time: "60 min",
    title: "Coding Test",
    detail: "Logic building, correct output, edge-case handling and code structure",
  },
  {
    n: "3",
    time: "45 min",
    title: "Technical / Debugging Round",
    detail: "Fixing broken programs, predicting output and explaining the fix",
  },
  {
    n: "4",
    time: "30 min",
    title: "Technical Interview",
    detail: "Core concepts, OOP, arrays and strings, and project discussion",
  },
  {
    n: "5",
    time: "20 min",
    title: "HR Interview",
    detail: "Communication, clarity, confidence and role readiness",
  },
];

export const crumbLinks = [
  { label: "Home", href: "#top", current: true },
  { label: "Coding Problems", href: codingProblemsPath },
  { label: "Aptitude", href: aptitudePath },
  { label: "Technical Interview", href: technicalInterviewPath },
  { label: "Student Outcomes", href: studentOutcomesPath },
];
