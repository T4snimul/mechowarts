import { arrow, box, text } from "@/lib/lessons/draw";
import { choice, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { page } from "./parts-hum1227-c";

const posts = [
  {
    post: "Assistant Engineer (Automation)",
    firm: "Teesta Packaging, Bogura",
    needs: "someone who can program a PLC and work in a team",
    skill: "programmed a PLC for a bottle sorter in my final project",
  },
  {
    post: "Trainee Officer (Maintenance)",
    firm: "Karnaphuli Cables, Chattogram",
    needs: "someone who can find faults in motors and keep records",
    skill: "tested and repaired twelve motors during my industrial training",
  },
  {
    post: "Junior Design Engineer",
    firm: "Haor Pumps, Sylhet",
    needs: "someone who can draw in SolidWorks and explain a design",
    skill: "drew all forty parts of a small pump in SolidWorks",
  },
];

const bullets = [
  {
    good: "Led four students who built a robot arm that lifts 2 kg",
    bad: [
      "Good at robots",
      "Was part of a robot project",
      "Hard working and honest",
    ],
  },
  {
    good: "Cut the test time of a circuit from 20 to 6 minutes with a small program",
    bad: [
      "Know programming very well",
      "Did some work on circuits",
      "Quick learner",
    ],
  },
  {
    good: "Taught basic wiring to 35 school pupils in three workshops",
    bad: [
      "Like to teach",
      "Took part in workshops",
      "Excellent communication skills",
    ],
  },
];

const lesson: Lesson = {
  id: "job-application",
  course: "Hum 1227",
  title: "Applying for a job: cover letter and CV",
  topics: ["Letter and Email Writing"],
  asked:
    "In five of the ten finals we have, and in every one since 2021: a CV or resume, a cover letter, or both, mostly for 5 marks each. A class test gave 10 marks for a CV.",
  recap: "write",
  stages: {
    match: {
      label:
        "On the left what an advert asks for: degree, PLC, team work. On the right what the applicant can show: BSc in Mechatronics, a bottle sorter, a robot club. Arrows join each wish to its proof.",
      draw: [
        text(130, 22, "advert asks", { part: "asks" }),
        text(520, 22, "you show", { part: "show", tone: "action" }),
        (
          [
            ["degree", ["BSc in", "Mechatronics"]],
            ["PLC", ["built a", "bottle sorter"]],
            ["team work", ["led the", "robot club"]],
          ] as const
        ).map(([wish, proof], i) => [
          box(10, 56 + i * 122, 240, 100, wish, { part: "asks" }),
          arrow(258, 106 + i * 122, 372, 106 + i * 122, { part: "join show" }),
          box(380, 56 + i * 122, 290, 100, [...proof], {
            part: "show",
            tone: "action",
          }),
        ]),
      ],
    },
    letter: {
      label:
        "A cover letter on one page: addresses and date, subject with the post, then three paragraphs: which post, why you, and asking for an interview. At the end the close and Encl.: CV.",
      draw: page([
        {
          part: "head",
          name: "addresses, date",
          y: 20,
          lengths: [140, 110, 80, 140, 120],
        },
        { part: "subject", name: "subject: the post", y: 112, lengths: [240] },
        {
          part: "which",
          name: "1 which post",
          y: 150,
          lengths: [290, 180],
        },
        {
          part: "why",
          name: "2 why you",
          y: 198,
          lengths: [290, 294, 286, 220],
          tone: "action",
        },
        {
          part: "meet",
          name: "3 let us meet",
          y: 274,
          lengths: [290, 190],
        },
        { part: "close", name: "close, name", y: 324, lengths: [110, 130] },
        { part: "enc", name: "Encl.: CV", y: 384, lengths: [80] },
      ]),
    },
    cv: {
      label:
        "A CV on one page: name and contact, profile, education, experience and projects, skills, and referees.",
      draw: page([
        {
          part: "name",
          name: "name, contact",
          y: 22,
          lengths: [170, 230],
          tone: "action",
        },
        { part: "profile", name: "profile", y: 70, lengths: [290, 200] },
        {
          part: "study",
          name: "education",
          y: 118,
          lengths: [290, 250, 270, 230],
        },
        {
          part: "work",
          name: "experience",
          y: 194,
          lengths: [290, 270, 284, 240],
        },
        { part: "skills", name: "skills", y: 270, lengths: [250, 200] },
        { part: "other", name: "awards, clubs", y: 316, lengths: [220, 180] },
        { part: "refs", name: "referees", y: 362, lengths: [270, 250, 160] },
      ]),
    },
    kinds: {
      head: ["CV", "Resume"],
      rows: [
        ["the whole career", "a short selection"],
        ["two pages or more", "one page, at most two"],
        ["research, study abroad", "jobs in industry"],
        ["grows with you", "made new for each post"],
      ],
    },
    lines: {
      head: ["Weak", "Strong"],
      rows: [
        ["Good at robots", "Built a robot arm that lifts 2 kg"],
        ["Did training", "Repaired 12 motors in four weeks"],
        ["Hard working", "Ran a club of 30 for one year"],
      ],
    },
    write: {
      steps: [
        "Underline what the post needs",
        "Letter: post, proof, interview",
        "CV: contact, profile, education, experience, skills, referees",
        "Newest first, with years",
        "Verbs and numbers in place of praise",
      ],
    },
  },
  scenes: [
    {
      id: "match",
      title: "What the reader looks for",
      lines: [
        {
          say: "Somebody has eighty applications on the desk, and gives each less than a minute. What does she look for?",
          cue: "match",
        },
        {
          say: "She has the advert in mind, with its wishes. A degree, some skill, a way of working.",
          cue: "match:asks",
        },
        {
          say: "So put a proof beside every wish. You say that you know a P L C? Tell her about the sorter that you built.",
          text: "So put a proof beside every wish. You say that you know a PLC? Tell her about the sorter that you built.",
          cue: "match:asks,join,show",
        },
        {
          say: "Two papers do this work. The C V lists the facts, and the cover letter explains why they fit this one post.",
          text: "Two papers do this work. The CV lists the facts, and the cover letter explains why they fit this one post.",
          cue: "match:show",
        },
      ],
    },
    {
      id: "letter",
      title: "The cover letter",
      lines: [
        {
          say: "It is a business letter on one page, with all the usual parts. The subject line names the post.",
          cue: "letter:head,subject",
        },
        {
          say: "The first paragraph says which post you want, where you read about it, and who you are, in one line.",
          cue: "letter:which",
        },
        {
          say: "The second is the heart. Take the two things that the post needs most, and show where you have done them.",
          cue: "letter:why",
        },
        {
          say: "The third thanks the reader and asks for an interview. Then the close, your name, and the note that a C V is enclosed.",
          text: "The third thanks the reader and asks for an interview. Then the close, your name, and the note that a CV is enclosed.",
          cue: "letter:meet,close,enc",
        },
      ],
      stop: {
        question: "What belongs in the first paragraph of a cover letter?",
        choices: [
          "The salary that you expect",
          "All your results since school",
          "Which post you want, and where you saw it",
          "Why you left your last job",
        ],
        answer: 2,
        because:
          "The firm may have ten open posts. Until the reader knows which one you mean, nothing else in the letter helps.",
      },
    },
    {
      id: "cv",
      title: "The CV",
      lines: [
        {
          say: "On top come your name, address, phone and an email address that sounds serious. A short profile may follow.",
          cue: "cv:name,profile",
        },
        {
          say: "Then education and experience, each with years. Begin with the newest, because it matters most.",
          cue: "cv:study,work",
        },
        {
          say: "Without a job so far, use projects, training and clubs as experience.",
          cue: "cv:work,other",
        },
        {
          say: "Name skills that can be tested: programs, machines, languages. Close with two referees, who know you and agreed to be asked.",
          cue: "cv:skills,refs",
        },
        {
          say: "Praise is weak, because everybody writes it. A verb with a number is strong, because it can be checked.",
          cue: "lines",
        },
      ],
      stop: {
        question: "Which line is best in a CV?",
        say: "Which line is best in a C V?",
        choices: [
          "Wrote a program that logs 200 readings a minute",
          "Excellent knowledge of programming",
          "Very interested in computers",
          "Attended a course where programs were written",
        ],
        answer: 0,
        because:
          "It starts with what you did and gives a number. The others are praise, a wish, or something that happened around you.",
      },
    },
    {
      id: "kinds",
      title: "CV or resume?",
      lines: [
        {
          say: "Strictly, a C V tells the whole career, and a resume is a short selection for one post.",
          text: "Strictly, a CV tells the whole career, and a resume is a short selection for one post.",
          cue: "kinds:2",
        },
        {
          say: "To study abroad, research, papers and test scores come first. For a factory, practical work does.",
          cue: "kinds:3",
        },
        {
          say: "Here people often use both words for the same paper. In the exam, one clear page is right for either.",
          cue: "kinds:4",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Read the question for the post, and note two things that it needs.",
          cue: "write:1",
        },
        {
          say: "In the letter, give post, proof and interview a paragraph each. Mention the enclosed C V.",
          text: "In the letter, give post, proof and interview a paragraph each. Mention the enclosed CV.",
          cue: "write:2",
        },
        {
          say: "In the C V, use clear headings, and put the newest entry first under each of them.",
          text: "In the CV, use clear headings, and put the newest entry first under each of them.",
          cue: "write:4",
        },
        {
          say: "Invent sensible details, with years and numbers. An empty frame with dots brings few marks.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const { post, firm, needs, skill } = rand.of(posts);
    const { good, bad } = rand.of(bullets);
    const born = rand.of([2016, 2017, 2018, 2019]);
    return [
      choice(
        rand,
        `Which first sentence is best for the post of ${post} at ${firm}?`,
        [
          `I am applying for the post of ${post}, which I saw on your website on 4 May. I have a BSc in Mechatronics.`,
          "I am looking for any job in your firm, and I can start at once.",
          "Since my childhood I have dreamt of becoming a great engineer.",
          "Please find my CV enclosed, and call me when you have read it.",
        ],
        "It names the post, the source and the degree. The reader knows in one line what the letter is about.",
      ),
      choice(
        rand,
        `${firm} wants ${needs}. Which sentence proves the most?`,
        [
          `I have ${skill}.`,
          "I am sure that I have all the skills that you need.",
          "I am honest, friendly and never late.",
          "I would like to learn everything in your firm.",
        ],
        "It names real work that fits the wish of the firm. The others only promise or praise.",
      ),
      sort(
        rand,
        "Cover letter or CV?",
        {
          "Cover letter": [
            "Why you want to work in this firm",
            "Thanks, and the wish for an interview",
            "Dear Sir or Madam",
          ],
          CV: [
            "The years of your degree and your college",
            "A list of programs that you can use",
            "Two referees with phone numbers",
          ],
        },
        "The CV lists facts under headings. The letter speaks to one reader, and links these facts to the post.",
      ),
      order(
        rand,
        "Put these entries of a CV in the order that employers expect.",
        [
          `BSc in Mechatronics, ${born + 3}-${born + 7}`,
          `Higher Secondary Certificate, ${born + 2}`,
          `Secondary School Certificate, ${born}`,
        ],
        "The newest entry comes first. It says most about what you can do now.",
      ),
      choice(
        rand,
        "Which of these lines is best under the heading Projects?",
        [good, ...bad],
        "A strong verb, what came out of it, and a number. Nobody can check the other lines.",
      ),
      order(
        rand,
        "Put the body of a cover letter in order.",
        [
          "I am applying for the post of Service Engineer, advertised on 9 June.",
          "The post needs somebody who can find faults quickly.",
          "In my training I found the faults of twelve machines in four weeks.",
          "I would be glad to tell you more in an interview.",
          "My CV with two referees is enclosed.",
        ],
        "First which post, then the wish of the firm, then your proof. The interview comes next, and the enclosure is mentioned last.",
      ),
      sort(
        rand,
        "You apply for a job as an engineer. What goes in the CV?",
        {
          "In the CV": [
            "Industrial training, with weeks and place",
            "A serious email address",
            "A prize in a robot contest",
          ],
          "Leave out": [
            "Why your last boss was unfair",
            "The jobs of your brothers",
            "The salary of your friends",
          ],
        },
        "Everything in a CV should help the reader to see that you fit the post. Complaints and family stories don't.",
      ),
    ];
  },
  written: [
    (rand) => {
      const { post, firm, needs } = rand.of(posts);
      return {
        ask: `${firm} is looking for a new ${post}, ${needs}. Write a cover letter for this post.`,
        guide: [
          [
            1,
            "Layout: your address, date, inside address, a subject line with the post, salutation",
          ],
          [
            1,
            "First paragraph: which post, where you saw it, and who you are in one line",
          ],
          [
            2,
            `Second paragraph: one proof for each wish of the firm (${needs}), with a real piece of work or a number`,
          ],
          [
            1,
            "Third paragraph: thanks and the wish for an interview. A close that fits, name, and Encl.: CV",
          ],
        ],
      };
    },
    (rand) => {
      const { post, firm } = rand.of(posts);
      return {
        ask: `Prepare a CV for the post of ${post} at ${firm}. Invent the details that you need.`,
        guide: [
          [1, "Name, address, phone and a serious email address on top"],
          [
            1,
            "Education with institute, subject, years and results, the newest first",
          ],
          [
            1,
            "Experience, training or projects that fit the post, with verbs and numbers",
          ],
          [1, "Skills that can be tested: programs, machines, languages"],
          [
            1,
            "Two referees with title and contact. Clear headings, one page, no spelling mistakes",
          ],
        ],
      };
    },
  ],
  past: {
    test: ["2df3a142-ee77-40d7-bb52-41391aeb5d2d"],
    final: [
      "e7c0d3a2-4f76-48af-a3aa-206d9f2b6e5f",
      "b258c716-4097-4619-9be1-ac31d9c1c386",
      "41e85507-77ca-4fed-b920-3fa794a792d3",
      "177992b6-16ec-4892-bf2e-f6b0305a1207",
      "1555d8ca-2d5f-4ac2-87a3-6deeae9d8fc9",
      "29071f7f-02ba-4273-97f3-ce194acc2b5f",
    ],
  },
};
export default lesson;
