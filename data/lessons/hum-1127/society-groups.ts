import { arrow, box, circle, text } from "@/lib/lessons/draw";
import { choice, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";

const society = [
  circle(340, 210, 60, "Society", { part: "society" }),
  box(105, 25, 160, 54, "Population", { part: "population" }),
  arrow(185, 81, 297, 167, { part: "population" }),
  box(415, 25, 160, 54, "Territory", { part: "territory" }),
  arrow(495, 81, 383, 167, { part: "territory" }),
  box(20, 183, 150, 54, "Culture", { part: "culture" }),
  arrow(173, 210, 277, 210, { part: "culture" }),
  box(495, 183, 180, 54, "Interaction", { part: "interaction" }),
  arrow(492, 210, 403, 210, { part: "interaction" }),
  box(240, 345, 200, 54, "Institutions", { part: "institutions" }),
  arrow(340, 342, 340, 273, { part: "institutions" }),
];

const stageRows: [string, string][] = [
  ["Forming", "polite and unsure"],
  ["Storming", "conflict over roles"],
  ["Norming", "rules and trust grow"],
  ["Performing", "work with one focus"],
  ["Adjourning", "goal met, group ends"],
];
const stageDraw = stageRows.flatMap(([name, note], i) => {
  const y = 20 + i * 74;
  const part = `s${i + 1}`;
  return [
    i ? arrow(140, y - 23, 140, y - 3, { part }) : [],
    box(30, y, 220, 48, name, { part }),
    text(290, y + 24, note, { part, at: "start" }),
  ];
});

const lesson: Lesson = {
  id: "society-groups",
  course: "Hum 1127",
  title: "Society, groups and their formation",
  topics: ["Society", "Groups and sub-groups", "Group formation and dynamics"],
  asked:
    "The question bank has no paper for this course, so this is kept short, at the depth of a 3 to 5 mark definition and classification.",
  recap: "write",
  stages: {
    society: {
      label:
        "A circle named society at the centre, joined by arrows to five boxes: population, territory, culture, interaction and institutions.",
      draw: society,
    },
    kinds: {
      head: ["Kind", "What it is", "Example"],
      rows: [
        ["Group", "contact, shared aims", "study circle"],
        ["Aggregate", "one place, one moment", "bus queue"],
        ["Category", "a trait, no contact", "all aged 20"],
        ["Primary", "small, warm", "family"],
        ["Secondary", "large, formal", "office"],
      ],
    },
    why: {
      points: [
        "Belonging: company and acceptance",
        "Security: facing danger and hardship together",
        "Self-esteem: respect and identity",
        "Information: news, advice and skills",
        "Goals: tasks that need many hands",
        "Proximity and likeness: neighbours and people alike",
      ],
    },
    stages: {
      label:
        "Five stages of group formation, one below the next: forming, storming, norming, performing and adjourning, each with a short note beside it.",
      draw: stageDraw,
    },
    dynamics: {
      head: ["Idea", "Meaning", "Example"],
      rows: [
        ["Norm", "shared rule", "be on time"],
        ["Role", "expected part", "leader"],
        ["Cohesion", "the bond", "all stay"],
        ["Conformity", "giving in", "say yes too"],
        ["Groupthink", "peace before truth", "no one warns"],
      ],
    },
    write: {
      steps: [
        "Define society: people, territory, culture, interaction, institutions",
        "Tell a group from an aggregate and a category, with examples",
        "Describe primary, secondary and sub-groups in one line each",
        "Tuckman, 1965: forming, storming, norming, performing. In 1977: adjourning",
        "Add two dynamics, such as norms, cohesion, conformity or groupthink",
      ],
    },
  },
  scenes: [
    {
      id: "society",
      title: "What is a society?",
      lines: [
        {
          say: "A society is a group of people who live together in a territory and share a way of life.",
          cue: "society",
        },
        {
          say: "It needs a population and a territory. Without people and a place, no society can exist.",
          cue: "society:population,territory",
        },
        {
          say: "It also needs culture and regular interaction. Shared beliefs, language and rules hold people together.",
          cue: "society:culture,interaction",
        },
        {
          say: "Institutions such as family, school and government carry that way of life from one generation to the next.",
          cue: "society:institutions",
        },
      ],
      stop: {
        question:
          "A crowd waits at a bus stop, then leaves on different buses. Why is this not a society?",
        choices: [
          "It has too many people",
          "It has no shared territory, culture or lasting interaction",
          "It has no elected leader",
          "Its members are all the same age",
        ],
        answer: 1,
        because:
          "A society needs a territory, shared culture and regular interaction over time. A crowd is only a temporary gathering.",
      },
    },
    {
      id: "kinds",
      title: "Groups and sub-groups",
      lines: [
        {
          say: "Not every set of people is a social group. A group needs regular interaction and shared expectations.",
          cue: "kinds:1",
        },
        {
          say: "Passengers in a bus queue are an aggregate, and all people aged twenty are a category. Neither has lasting ties.",
          cue: "kinds:3",
        },
        {
          say: "Primary groups are small, warm and face to face. Secondary groups are larger, formal and built for a purpose.",
          cue: "kinds:5",
        },
        {
          say: "A sub-group is a smaller group inside a larger one, such as a team inside a club or a faction inside a party.",
          cue: "kinds:5",
        },
      ],
      stop: {
        question: "Which example is a secondary group?",
        choices: [
          "A family of four",
          "A university class of sixty students",
          "Two close friends",
          "People waiting under a shed for rain to stop",
        ],
        answer: 1,
        because:
          "A class is large, formal and formed for one purpose. A family and close friends are primary groups, and people waiting are only an aggregate.",
      },
    },
    {
      id: "why",
      title: "Why groups form",
      lines: [
        {
          say: "People join groups for belonging, security and respect. A group gives company, protection and a sense of worth.",
          cue: "why:3",
        },
        {
          say: "Groups also share information and do tasks that one person cannot do alone, such as building a bridge.",
          cue: "why:5",
        },
        {
          say: "We also join people who are near us and like us. Neighbours, classmates and people of the same taste meet more often.",
          cue: "why:6",
        },
      ],
    },
    {
      id: "stages",
      title: "How a group grows",
      lines: [
        {
          say: "Bruce Tuckman found that a small group passes through stages. Each one has its own mood.",
          text: "Bruce Tuckman (1965) found that a small group passes through stages. Each one has its own mood.",
          cue: "stages:s1",
        },
        {
          say: "First is forming, when members are polite and unsure. Then storming brings open conflict over roles and rules.",
          cue: "stages:s1,s2",
        },
        {
          say: "Norming settles shared rules and trust. Performing follows, and the group works with focus.",
          cue: "stages:s3,s4",
        },
        {
          say: "At last comes adjourning, when the task is done and the group breaks up. Tuckman added this stage later.",
          cue: "stages:s5",
        },
      ],
      stop: {
        question:
          "A project team argues openly about who should lead and how to divide the work. Which stage is this, and what does it need?",
        choices: [
          "Norming, so they should avoid all argument",
          "Storming, so they need time to settle roles and rules",
          "Performing, so they can start the final work",
          "Forming, so they should meet only to be polite",
        ],
        answer: 1,
        because:
          "Storming is the stage of open conflict over roles and ideas. A group that never settles it cannot build fair norms.",
      },
    },
    {
      id: "dynamics",
      title: "Group dynamics",
      lines: [
        {
          say: "Inside a group, members learn norms and roles. A norm is a shared rule, and a role is the expected part of a member.",
          cue: "dynamics:2",
        },
        {
          say: "Cohesion is the bond that holds members together. It helps work, but very strong cohesion can bring conformity.",
          cue: "dynamics:4",
        },
        {
          say: "Under conformity people agree with the majority to be accepted. In groupthink they even keep quiet about a mistake.",
          cue: "dynamics:5",
        },
        {
          say: "Large groups also hold sub-groups, such as factions in a party. Rival sub-groups can split the whole group.",
          cue: "dynamics:5",
        },
      ],
      stop: {
        question:
          "A club committee agrees on a costly plan. Two members doubt it, but they say nothing so as not to spoil the friendly mood. What is this?",
        choices: [
          "Conformity and groupthink",
          "A primary group",
          "Cultural lag",
          "Role conflict",
        ],
        answer: 0,
        because:
          "The doubters keep quiet under group pressure to protect harmony, so a bad plan passes without a check.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Begin with a one-line definition of society and its five elements.",
          cue: "write:1",
        },
        {
          say: "Then tell a group from an aggregate and a category, with a clear example for each.",
          cue: "write:2",
        },
        {
          say: "Name the stages of group formation, and say what happens in storming and in norming.",
          cue: "write:4",
        },
        {
          say: "End with two group dynamics, such as norms, cohesion or groupthink.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => [
    choice(
      rand,
      "What makes a set of people a social group rather than an aggregate?",
      [
        "They interact regularly and share expectations",
        "They are in the same place at the same time",
        "They share one physical trait",
        "They all belong to the same age group",
      ],
      "An aggregate is only a crowd in one place for a moment. A group adds regular interaction and shared expectations.",
    ),
    choice(
      rand,
      "A trade union is formed to bargain for higher wages. Which reason for joining groups does this best show?",
      [
        "Reaching a goal that needs many hands",
        "Proximity of neighbours",
        "A shared physical trait",
        "Avoiding all social contact",
      ],
      "Bargaining needs numbers, so workers combine to reach a goal that one worker cannot reach alone.",
    ),
    sort(
      rand,
      "Primary group or secondary group?",
      {
        "Primary group": [
          "A family at dinner",
          "Two close friends",
          "A small circle of old friends",
        ],
        "Secondary group": [
          "A class of sixty students",
          "All staff of a large bank",
          "A trade union",
        ],
      },
      "Primary groups are small, intimate and face to face. Secondary groups are larger, formal and formed for a purpose.",
    ),
    sort(
      rand,
      "Aggregate or category?",
      {
        Aggregate: [
          "Passengers waiting for a bus",
          "People watching a street show",
          "People in a cinema queue",
        ],
        Category: [
          "All left-handed students",
          "All citizens over sixty",
          "All people born in May",
        ],
      },
      "An aggregate is together in one place for a moment. A category shares a trait but need not meet at all.",
    ),
    order(
      rand,
      "Put the stages of group formation in order.",
      [
        "Forming: polite and unsure",
        "Storming: conflict over roles",
        "Norming: rules and trust grow",
        "Performing: work with focus",
        "Adjourning: the group ends",
      ],
      "Forming, storming, norming, performing and adjourning is the usual path of a group with a task.",
    ),
    choice(
      rand,
      "A newspaper exposes a wrong plan that a committee passed without any objection, though two members had doubts. Which pattern fits best?",
      ["Groupthink", "A primary group", "An aggregate", "Cultural diffusion"],
      "In groupthink, members silence their doubts to keep harmony, so the group loses its check on a bad decision.",
    ),
  ],
  written: [
    () => ({
      ask: "What is a society? Name its main elements, and distinguish a social group from an aggregate and a category.",
      guide: [
        [
          1,
          "Society: people living in a territory and sharing a way of life through interaction",
        ],
        [
          1,
          "Elements: population, territory, culture, interaction and institutions",
        ],
        [
          1,
          "Group: regular interaction and shared expectations, with an example",
        ],
        [
          1,
          "Aggregate: people in one place for a moment without lasting ties, with an example",
        ],
        [
          1,
          "Category: people who share a trait but do not interact, with an example",
        ],
      ],
    }),
    () => ({
      ask: "Describe the stages of group formation. Explain two group dynamics that can help or harm a group.",
      guide: [
        [
          1,
          "Tuckman, 1965. Forming: members are polite, careful and unsure of their place",
        ],
        [1, "Storming: open conflict over roles, rules and ideas"],
        [
          1,
          "Norming, performing and adjourning, in that order, with one line each",
        ],
        [
          1,
          "One helpful dynamic, such as cohesion, norms or role clarity, explained",
        ],
        [
          1,
          "One harmful dynamic, such as conformity, groupthink or a rival sub-group, explained",
        ],
      ],
    }),
  ],
  past: { test: [], final: [] },
};
export default lesson;
