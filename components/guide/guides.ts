import { locate } from "@/components/dashboard/places";

export type GuideStep = {
  /** What to light up. The first match on screen is used. */
  target: string;
  title: string;
  text: string;
};

const search = '[data-guide="search"]';
const person = '[data-guide="person"]';

/**
 * What to point at on the first visit to each page. Three steps at most, only
 * about things the page can't say by itself. A step whose target isn't on the
 * page is skipped.
 */
export const guides: Record<string, GuideStep[]> = {
  Today: [
    {
      target: 'nav[aria-label="Main menu"]',
      title: "Everything is in five places",
      text: "The coloured one is open. Its pages are at the top, and those you need less often wait under More.",
    },
    {
      target: '[data-guide="plan"]',
      title: "Start here each day",
      text: "The next thing that matters, and one button to begin.",
    },
    {
      // The first is the sidebar, the second a phone.
      target: '[data-guide="own-stats"], [data-guide="you"]',
      title: "This is you",
      text: "Your level, dark mode and profile stay here. The sliders add your league, CGPA and focus time.",
    },
  ],
  Theories: [
    {
      target: '[data-guide="course"]',
      title: "Open a course",
      text: "Its slides, books, notes, syllabus and your progress are inside.",
    },
    {
      target: 'button[aria-label="Semester"]',
      title: "Look at another semester",
      text: "All eight are here, from the first to the last.",
    },
  ],
  Sessionals: [
    {
      target: '[data-guide="course"]',
      title: "Open a sessional",
      text: "On Today, its part fills with each lab you attend.",
    },
  ],
  Materials: [
    {
      target: '[data-guide="add-note"]',
      title: "Share your notes",
      text: "A Google Drive link is enough. Everyone who opens this course finds them here.",
    },
  ],
  "Open notes": [
    {
      target: '[data-guide="buy"]',
      title: "Look first, then pay",
      text: "The first page is free to see. You pay the owner with bKash, and the rest opens when they confirm it.",
    },
    {
      target: '[data-guide="note-links"]',
      title: "More on the same topic",
      text: "Slides, books and videos the owner chose.",
    },
  ],
  "Report cover": [
    {
      target: '[data-guide="cover-course"]',
      title: "Start with the course",
      text: "Its teachers, your last lab and your next one fill in by themselves.",
    },
    {
      target: '[data-guide="cover-more"]',
      title: "Several reports to hand in?",
      text: "Add each experiment and download all the covers in one file.",
    },
    {
      target: '[data-guide="cover-report"]',
      title: "Skip joining files by hand",
      text: "Choose your finished report and the cover becomes its first page.",
    },
  ],
  "All semesters": [
    {
      target: '[data-guide="add-results"]',
      title: "Add your results",
      text: "Choose the grade of each course. Your GPA and CGPA are worked out for you, and only you see them.",
    },
    {
      target: '[data-guide="semester-row"]',
      title: "A higher CGPA pays the most",
      text: "Each semester that raises it earns at least 2,000 XP. A lower one never takes any away.",
    },
  ],
  Course: [
    {
      target: '[data-guide="next-lesson"] a',
      title: "Go on learning here",
      text: "This button always opens the next lesson. The focus timer starts with it and counts your time.",
    },
    {
      target: '[data-guide="lesson-topics"]',
      title: "What a lesson teaches",
      text: "These are its topics in the syllabus. Finish the lesson and they are ticked as learned.",
    },
    {
      target: '[data-guide="again"]',
      title: "Lessons come back",
      text: "After 3, 10 and 30 days. A quick look then keeps them until the exam.",
    },
  ],
  "Focus timer": [
    {
      target: '[data-guide="dial"]',
      title: "Turn it to set the time",
      text: "One mark is a minute. Two turns give two hours. Break turns it to your next break, and Extra lets the timer go on when your time is up.",
    },
    {
      target: 'button[aria-label="Who can join"]',
      title: "Study with your series",
      text: "Let them see your timer and join it. You can join theirs too, and you both finish at the same time.",
    },
    {
      target: '[data-guide="timer"]',
      title: "Then start",
      text: "It keeps going while you use other pages. Stop early and the time still counts. Even the shortest session earns today’s focus day.",
    },
  ],
  "Open lesson": [
    {
      target: '[data-guide="lesson-stage"]',
      title: "Watch, then answer",
      text: "It stops now and then to ask you something. The words are below the drawing, so you can watch without sound.",
    },
    {
      target: '[data-guide="lesson-controls"]',
      title: "Go anywhere in it",
      text: "Tap or drag the bar. The focus timer starts with the lesson, and you can move or hide it.",
    },
    {
      target: '[data-guide="lesson-steps"]',
      title: "Then do it yourself",
      text: "Practise it, write an answer, and try the questions of past papers. After that, its topics are ticked in your syllabus.",
    },
  ],
  "Question bank": [
    {
      target: '[data-guide="practise"]',
      title: "Practise one at a time",
      text: "Answer, then see the solution. You go on from where you stopped.",
    },
    {
      target: '[data-guide="take-test"]',
      title: "Or test yourself",
      text: "A quick test, a written one, or a whole past paper, against the clock.",
    },
    {
      target: '[data-guide="question-views"]',
      title: "What is yours",
      text: "Yours keeps your tests, your challenges, the questions you saved and those to try again.",
    },
  ],
  Challenge: [
    {
      target: '[data-guide="challenge-players"]',
      title: "Marks stay closed at first",
      text: "You see how the others did once you have answered yourself.",
    },
  ],
  "Reading questions": [
    {
      target: '[data-guide="show-solutions"]',
      title: "Read with or without solutions",
      text: "Open them all here, or one by one under each question.",
    },
  ],
  "One question": [
    {
      target: '[data-guide="read-all"]',
      title: "Read them all at once",
      text: "Options shows the whole paper or topic on one page, or only the questions of semester finals or class tests.",
    },
    {
      target: '[data-guide="save"]',
      title: "Save it for later",
      text: "It waits for you on the page of its course. Only you see it.",
    },
    {
      target: '[data-guide="report"]',
      title: "Does it look wrong?",
      text: "Say what is wrong. Another student looks at it, and you earn XP once it is fixed.",
    },
  ],
  Championship: [
    {
      target: '[data-guide="championship-covers"]',
      title: "Practise what comes up",
      text: "The paper is made from the question bank. Each row opens the questions it can take.",
    },
    {
      target: '[data-guide="championship-rules"]',
      title: "Once a week, once each",
      text: "Pick a quiet moment on Friday evening. The time runs on when you leave the page.",
    },
    {
      target: '[data-guide="championship-results"]',
      title: "Learn from the last one",
      text: "Open a Friday to see its first ten and every solution.",
    },
  ],
  Leagues: [
    {
      target: '[data-guide="league"]',
      title: "Only this week counts",
      text: "Everyone starts from zero on Saturday. The top fifth moves up a league.",
    },
    {
      target: '[data-guide="league-view"]',
      title: "Your series, or everyone",
      text: "The department table compares every series on the same things.",
    },
  ],
  Stats: [
    {
      target: '[aria-labelledby="days-title"]',
      title: "Your week in focus",
      text: "One bar for each day you finished a session.",
    },
    {
      target: '[data-guide="by-course"]',
      title: "Where the time went",
      text: "Pick a course on the timer to see it here.",
    },
  ],
  Calendar: [
    {
      target: ".page-toolbar",
      title: "Move through the semester",
      text: "Change the week, the view, or filter to one course. The arrows at the left bring back the other pages.",
    },
    {
      target: '[data-guide="attendance"]',
      title: "You count as present",
      text: "Missed one today? Tap its tick. For an older class, open it.",
    },
    {
      target: '[aria-label="Mark attendance in bulk"]',
      title: "Missed a few?",
      text: "Mark several classes at once from here.",
    },
  ],
  Timetable: [
    {
      target: '[aria-label="Timetable"]',
      title: "The normal week",
      text: "This is the plan without holidays or changes. The calendar has those.",
    },
    {
      target: '[data-guide="view"]',
      title: "Prefer a list?",
      text: "Switch between the grid and a list.",
    },
  ],
  "Class tests": [
    {
      target: '[data-guide="test"]',
      title: "Open a test",
      text: "See its topics, and add your marks when you get them.",
    },
    {
      target: '[data-guide="averages"]',
      title: "Your averages",
      text: "Worked out from the marks you add. Only you can see them.",
    },
  ],
  "Lab finals": [
    {
      target: '[data-guide="lab-finals"]',
      title: "Two groups, two dates",
      text: "Find your half of the series, first 30 or second 30.",
    },
  ],
  "Semester exams": [
    {
      target: '[data-guide="final"]',
      title: "Open an exam",
      text: "Each one shows how many days are left. Open it for the details.",
    },
  ],
  Chat: [
    {
      target: '[aria-label="Conversations"]',
      title: "Your series is on top",
      text: "Below it are your groups, your series and your friends.",
    },
    {
      target: '[data-guide="new-group"]',
      title: "Make a group",
      text: "Good for a lab team or a project.",
    },
  ],
  Students: [
    {
      target: search,
      title: "Find a student",
      text: "Search by name, roll or school. Only your friends and students who share their profile are here.",
    },
    {
      target: '[data-guide="filters"]',
      title: "Show only some",
      text: "Choose a series, or filter by blood group, hometown and where they studied.",
    },
    {
      target: person,
      title: "Get in touch",
      text: "Message them, or press the card to see all about them. Students of other series can become your friends.",
    },
  ],
  Teachers: [
    {
      target: search,
      title: "Find a teacher",
      text: "Search by name or office, or show one rank.",
    },
    {
      target: person,
      title: "Reach a teacher",
      text: "Press their phone number or email. Press the card to see everything.",
    },
  ],
  Staff: [
    {
      target: person,
      title: "Reach them",
      text: "Press a phone number to call, or an email to write. Press the card to see everything.",
    },
  ],
  Alumni: [
    {
      target: '[data-guide="map"]',
      title: "Where graduates work",
      text: "Press a pin to see who is there. On a phone, use two fingers to move and zoom. On a computer, hold Ctrl and scroll.",
    },
    {
      target: '[data-guide="my-work"]',
      title: "Put yourself on it",
      text: "Your company, your job and your city. You can take them away at any time.",
    },
    {
      target: search,
      title: "Looking for a company?",
      text: "Search its name, a job or a city. Only those pins stay.",
    },
  ],
  Memories: [
    {
      target: '[data-guide="watch"]',
      title: "Sit back and watch",
      text: "The photos play one after another, from the first day to the last.",
    },
    {
      target: '[data-guide="add-photos"]',
      title: "Add yours",
      text: "Choose many at once. The day of each photo fills in by itself.",
    },
    {
      target: '[data-guide="albums"]',
      title: "Every series has an album",
      text: "You see them all while admin editing is on. Students only see the album of their own series.",
    },
  ],
  "Course access": [
    {
      target: '[data-guide="semester-access"]',
      title: "A full semester costs less",
      text: "Unlock all its courses with one payment. Courses you have already are left out of the price.",
    },
  ],
  "Payments and prices": [
    {
      target: '[data-guide="payments"]',
      title: "Everybody who paid",
      text: "Search a name, roll, course or transaction ID.",
    },
    {
      target: '[data-guide="prices"]',
      title: "Every price is here",
      text: "The price of a credit, each course and semester, discount codes, and what is free.",
    },
  ],
  Wall: [
    {
      target: '[data-guide="write-post"]',
      title: "Share something",
      text: "News, a thought or photos. Every student who is signed in can see it.",
    },
    {
      target: '[data-guide="ask-blood"]',
      title: "When somebody needs blood",
      text: "Press the drop. Everybody with that blood group is told at once. Add yours to your profile, so that you are told too.",
    },
  ],
  Storage: [
    {
      target: '[data-guide="storage"]',
      title: "Room for your photos",
      text: "Deleting a post gives you its room back. More room costs money once, and stays yours.",
    },
  ],
  Donate: [
    {
      target: '[data-guide="services"]',
      title: "What the app runs on",
      text: "How full each free limit is, read from the services themselves, and what the next step would cost.",
    },
    {
      target: '[data-guide="donate"]',
      title: "Any amount gives you a vote",
      text: "Send it with bKash and write the transaction ID here. Then choose what we upgrade first.",
    },
    {
      target: '[data-guide="donation-work"]',
      title: "Only you see this part",
      text: "The setup guide, donations that wait for you, and whether bKash messages verify the others.",
    },
  ],
  "My profile": [
    {
      target: '[data-guide="audience"]',
      title: "You decide who sees you",
      text: "Choose Only me to stay off the Students page. Only your friends still find you there.",
    },
    {
      target: '[data-guide="badges"]',
      title: "Show your badges",
      text: "Each one says how to earn it. Whoever sees your profile sees them on Students, until you choose something else here.",
    },
    {
      target: '[data-guide="settings"]',
      title: "Settings live here",
      text: "Dark mode, these guides, your password and Google Calendar.",
    },
  ],
  Questions: [
    {
      target: '[data-guide="add-questions"]',
      title: "Add questions here",
      text: "Write one yourself, or import many from a file. They can be used right away.",
    },
    {
      target: '[data-guide="questions"]',
      title: "Fix what is wrong",
      text: "Open a question to see its answer, correct it, or retire it so it isn’t used.",
    },
  ],
  Semesters: [
    {
      target: '[data-guide="semester"]',
      title: "The semester at a glance",
      text: "Change its dates, start it or end it from here.",
    },
    {
      target: '[data-guide="semester-courses"]',
      title: "Courses and teachers",
      text: "A dashed card still needs a teacher. Open one to change it.",
    },
    {
      target: '[data-guide="google-calendar"]',
      title: "Classes in Google Calendar",
      text: "Turn it on once for a series. After that it follows every change.",
    },
  ],
  Users: [
    {
      target: '[aria-labelledby="waiting-title"]',
      title: "New students wait here",
      text: "Check the name and roll before you approve.",
    },
    {
      target: '[data-guide="roles"]',
      title: "Who runs each series",
      text: "Give a student the role of representative or content manager.",
    },
  ],
  "Course teachers": [
    {
      target: person,
      title: "Open a teacher",
      text: "Link a RUET profile to show their picture everywhere.",
    },
  ],
};

/** Shown while a page of that place loads. */
const hints: Record<string, string[]> = {
  Today: [
    "Learn a topic and its part of your machine fills up.",
    "Focus on four of the last seven days to meet your goal.",
  ],
  Courses: [
    "Start a lesson and the focus timer starts with it.",
    "Mark a slide as done and its topics fill your machine.",
    "Classmates share their notes. Find them under Materials in a course.",
    "Add your results after each semester to see your CGPA. All semesters is under More.",
  ],
  Practice: [
    "One finished session is enough for a focus day.",
    "Join a classmate on the focus timer and you both finish at the same time.",
    "The timer keeps going while you use other pages.",
    "A quiet week never moves you down a league.",
    "The championship is on Friday, from 8 PM to 10 PM. It takes 25 minutes.",
    "Found a wrong answer in the question bank? Report it and earn XP.",
    "A quick test has ten questions and takes fifteen minutes.",
    "Challenge a classmate from a course, Students or Chat. You both get the same questions.",
    "Read a whole past paper on one page before you take it as a test.",
  ],
  Calendar: [
    "You count as present unless you mark yourself absent.",
    "Only you can see the marks you add.",
  ],
  Family: [
    "Add your blood group to your profile, and you are told when somebody needs it.",
    "Filter Students by blood group to find who can donate.",
    "Tap the phone number or email of a teacher to reach them.",
    "Add students of other series as friends, on their card in Students.",
    "Search a company on the Alumni map to find a graduate who works there.",
    "Your series has its own album in Memories. Only your series can see it.",
    "Donate, under More in Family, shows what the app costs to run.",
  ],
  Chat: [
    "Make a group for your lab team or project.",
    "Message a senior from their card in Students, and press Send intro to introduce yourself.",
  ],
  Profile: [
    "You can share each detail with a different group of people.",
    "Choose which stats stay in the menu with the sliders beside dark mode.",
  ],
};

/** The name of the guide for an address. An open course has its own. */
export function guideName(address: string) {
  const { place, tab, params } = locate(address);
  // Nothing should pop up over a test while its time runs.
  if (tab?.label === "Question bank" && params.get("test")) return "Test";
  if (tab?.label === "Question bank" && params.get("challenge"))
    return "Challenge";
  if (tab?.label === "Question bank" && params.get("read"))
    return "Reading questions";
  if (
    tab?.label === "Question bank" &&
    (params.get("n") || params.get("question"))
  )
    return "One question";
  // Going over a lesson again takes two minutes and explains itself.
  if (place?.label === "Courses" && params.get("lesson"))
    return params.get("again") ? "" : "Open lesson";
  if (place?.label === "Courses" && params.get("note")) return "Open notes";
  if (place?.label === "Courses" && params.get("course"))
    return params.get("tab") === "materials" ? "Materials" : "Course";
  return tab?.label ?? place?.label ?? "";
}

/** One hint about the place being opened. It changes every minute. */
export function hintFor(address: string, now: number) {
  const options = hints[locate(address).place?.label ?? "Today"] ?? hints.Today;
  return options[Math.floor(now / 60_000) % options.length];
}
