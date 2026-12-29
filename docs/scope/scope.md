# Scope: Mechowarts

Student portal for the Department of Mechatronics Engineering at RUET.

**Build approach:** Tracer Bullet (build one thin path through data, access, and pages before expanding).
**Workflow:** Beta (verify the app and add tests after building).

_These are recommendations to keep your build orderly. You can skip anything that does not fit._

## At a glance

| #   | Feature                                         | Phase   | Status      |
| --- | ----------------------------------------------- | ------- | ----------- |
| 1   | Schedule                                        | Slice 1 | done        |
| 2   | XP, leagues, badges and the weekly championship | Slice 2 | done        |
| 3   | Tutoring between students                       | Slice 3 | dropped     |
| 4   | Notes                                           | Slice 3 | done        |
| 5   | Lessons                                         | Slice 4 | in-progress |
| 6   | Alumni and Memories                             | Slice 5 | in-progress |
| 7   | Focus together                                  | Slice 6 | in-progress |
| 8   | Challenges                                      | Slice 7 | in-progress |
| 9   | Class calendar in Google Calendar               | Slice 8 | in-progress |
| 10  | Donations                                       | Slice 9 | in-progress |

## Slice 1: Schedule

### 1. Schedule · done

Two Schedule pages let students view class and exam information, while representatives manage assigned series and one administrator manages series access.
**Done when:** Students can view their series routine and exam schedule, save private marks, and select archived semesters. Representatives and the administrator can manage only the schedules their roles allow.

- [x] Design it (spec): `/architect Schedule`
- [x] Build it: `/develop Schedule`
  - [x] Database and role checks, including administrator and representative access (AC-2, AC-7, AC-8)
  - [x] Class Routine, representative setup, publication, and archive flow (AC-2, AC-3, AC-6, AC-8)
  - [x] Exam Schedule, tests, and date specific lecture replacement (AC-4, AC-8)
  - [x] Private marks, calculations, and responsive states (AC-1, AC-5, AC-6, AC-8)
- [x] Verify it: `/check verify Schedule`
- [x] Test it: `/test Schedule`
      Spec [0001](../specs/0001-schedule/index.md)
      Code [app/dashboard/schedule](../app/dashboard/schedule)

## Slice 2: Practice that adds up

### 2. XP, leagues, badges and the weekly championship · done

Students earn XP for focus, learned topics, a higher CGPA and a weekly online test made from previous years' questions. Levels, weekly leagues and a few badges show the result in Practice and Profile.
**Done when:** Every student has a level that only grows, each series has weekly leagues, and a championship based on the coming exams runs each Friday, and a student can add their results to see their CGPA.

- [x] Design it (spec): `/architect XP, leagues, badges and the weekly championship`
- [x] Build it: `/develop XP, leagues, badges and the weekly championship`
  - [x] XP and levels on Profile (AC-1, AC-2, AC-3, AC-4)
  - [x] Leagues for each series and the department (AC-13, AC-14, AC-15, AC-16)
  - [x] Question bank with questions for 2-2 (AC-5, AC-12)
  - [x] All semesters, results and CGPA (AC-20, AC-21)
  - [x] Question bank for every student as a beta: practice, mock tests, reports and fixes (AC-22, AC-23, AC-24, AC-25, AC-26, AC-27)
  - [x] Read a whole paper or topic, save questions, try the wrong ones again, and search their semester (AC-28, AC-29)
  - [x] Weekly championship, from the paper to the results (AC-6, AC-7, AC-8, AC-9, AC-10, AC-11)
  - [x] Badges, notifications, guides and hints (AC-17, AC-18, AC-19)
- [x] Verify it: `/check verify XP, leagues, badges and the weekly championship`, [checks of 26 December 2026](../reviews/2026-12-26-every-role.md)
- [x] Test it: `/test XP, leagues, badges and the weekly championship`
      Spec [0003](../specs/0003-xp-leagues-badges/index.md)
      Code [lib/xp](../../lib/xp)

## Slice 3: Learn from each other

### 3. Tutoring between students · dropped

The owner dropped it on 2026-12-26, before it was ever switched on.

      Spec [0004](../specs/0004-tutoring/index.md)

### 4. Notes · done

Students share their notes by course, with the slides, books and videos that go with them. Most are free and live on Google Drive. An owner can also sell one, and then the pages are encrypted, open only in the app and carry the reader's roll number.
**Done when:** A student can share a free note, sell a paid one, and buy one from someone else, and nobody can open or download pages they did not pay for.

- [x] Design it (spec): Notes
- [x] Build it: `/develop Notes`
  - [x] Free notes, links and the list (AC-1, AC-9, AC-10, AC-11)
  - [x] Paid notes: pages, encryption, the reader and buying (AC-2, AC-3, AC-4, AC-5, AC-6, AC-7, AC-12)
  - [x] The bell and guides (AC-8, AC-13)
- [x] Verify it: `/check verify Notes`, [checks of 26 December 2026](../reviews/2026-12-26-every-role.md)
- [x] Test it: `/test Notes`
      Spec [0005](../specs/0005-notes/index.md)
      Code [lib/notes](../../lib/notes)

## Slice 4: Learn it, then do it

### 5. Lessons · in-progress

Short narrated lessons on the course pages, one for each topic of the syllabus, as deep as past class tests and finals ask. Each has something to do and the real questions after it. Labs get lessons that prepare for the bench and the viva.
**Done when:** Every course of the semester has its lessons, a student has checked them, and the finals only need the short version of what was learned before.

- [x] Design it (spec): Lessons
- [ ] Build it: `/develop Lessons`
  - [x] One lesson from start to end, with its voice, playable, past questions and XP (AC-1 to AC-9)
  - [x] Lessons for the five theory courses, on their pages (AC-4 to AC-6, AC-11)
  - [x] Lessons for the four sessionals, with a viva (AC-10)
  - [ ] A student reads the lessons of each course before its first class test
  - [x] Bring back finished lessons after a few days (AC-12)
- [x] Verify it: `/check verify Lessons`, [checks of 26 December 2026](../reviews/2026-12-26-every-role.md)
- [x] Test it: `/test Lessons`
      Spec [0006](../specs/0006-lessons/index.md)
      Code [lib/lessons](../../lib/lessons)

## Slice 5: Stay in touch

### 6. Alumni and Memories · in-progress

Graduates on a map of where they work, and an album of photos for each series, both in People.
**Done when:** The administrator can mark a series as graduated, its graduates can put their workplace on the map, and every series can fill an album that is a pleasure to watch.

- [x] Design it (spec): Alumni and Memories
- [x] Build it: `/develop Alumni and Memories`
  - [x] Graduated series, workplaces and the map (AC-1 to AC-7)
  - [x] Albums, adding photos and the slide show (AC-8 to AC-13)
  - [x] Guides, hints and tests (AC-14)
- [ ] Verify it: `/check verify Alumni and Memories`
- [x] Test it: `/test Alumni and Memories`
      Spec [0007](../specs/0007-alumni-memories/index.md)
      Code [lib/alumni](../../lib/alumni), [lib/memories](../../lib/memories)

## Slice 6: Focus without waiting

### 7. Focus together · in-progress

Students of a series see who is focusing, join them and finish at the same time, in an app that answers at once.
**Done when:** Two students can focus together from their own phones, nobody is seen who did not choose it, and no press waits on a far away database.

- [x] Design it (spec): Focus together
- [x] Build it: `/develop Focus together`
  - [x] App and database in one region, warm links, nothing in the way of a press (AC-10 to AC-13)
  - [x] See, join and invite classmates (AC-1 to AC-9)
- [ ] Verify it: `/check verify Focus together`
- [x] Test it: `/test Focus together`
      Spec [0008](../specs/0008-focus-together/index.md)
      Code [lib/focus](../../lib/focus)

## Slice 7: Against each other

### 8. Challenges · in-progress

Students send classmates the same questions from the question bank, each answers when it suits them, and then they see who knew most.
**Done when:** Two students can challenge each other from their own phones, nobody sees marks before their own, and each hears once how it went.

- [x] Design it (spec): Challenges
- [x] Build it: `/develop Challenges`
  - [x] Send, start, say not now and call off (AC-1 to AC-3, AC-5, AC-7, AC-10)
  - [x] Marks, results, the bell and championship evenings (AC-4, AC-6, AC-8, AC-9, AC-11 to AC-13)
- [ ] Verify it: `/check verify Challenges`
- [x] Test it: `/test Challenges`
      Spec [0009](../specs/0009-challenges/index.md)
      Code [lib/challenges](../../lib/challenges)

## Slice 8: Where students already look

### 9. Class calendar in Google Calendar · in-progress

A student adds a Google address and sees the calendar of their half in Google Calendar. What a representative changes in the app changes there too.
**Done when:** A student of the 24 series has the calendar on their own phone, a change saved in the app is there within a minute, and saving never waits for Google.

- [x] Design it (spec): Class calendar in Google Calendar
- [ ] Build it: `/develop Class calendar in Google Calendar`
  - [x] Try the link, bringing events back and wrong addresses with Google itself (AC-5, AC-7)
  - [x] Tests and exams in Google, for a series the administrator turned on (AC-1, AC-3 to AC-6, AC-11 to AC-13)
  - [x] The address, sharing, and losing access (AC-7 to AC-10)
  - [x] Classes, labs and vacations (AC-2)
- [ ] Verify it: `/check verify Class calendar in Google Calendar`
- [ ] Test it: `/test Class calendar in Google Calendar`
      Spec [0010](../specs/0010-google-calendar/index.md)
      Code [lib/google-calendar](../../lib/google-calendar)

## Slice 9: Paying for it

### 10. Donations · in-progress

Students see what the app runs on and how full each free limit is, give money with bKash, and vote for what is upgraded first.
**Done when:** A donation with a matching bKash message is verified by itself, every other one waits for the administrator on the same page, and donors can vote.

- [x] Design it (spec): Donations
- [x] Build it: `/develop Donations`
- [ ] Verify it: `/check verify Donations`
- [x] Test it: `/test Donations`
      Spec [0011](../specs/0011-donations/index.md)
      Code [app/dashboard/donate](../../app/dashboard/donate)

## Legend

`in-progress` means the feature has a confirmed spec and is ready to build. Beta includes app verification and tests. The spec holds the detailed requirements and build tasks.
