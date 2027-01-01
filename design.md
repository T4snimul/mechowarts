---
name: mechowarts-assembly
source: chosen direction, spec 0002, redrawn as a workbench in January 2027
character: "Your semester is a machine you put together. You build it on a workbench: white sheets on a light table, one dark bench for what the page is about, and a part in its own hue for every course. Dashed is still to do, brass is earned, teal is what to tap."
reference: "docs/specs/0002-design-system/reference.png"
tokens: "styles/theme.css"
---

## The idea

Each semester is one machine and each course is a part of it. Finishing topics fits the parts. The style comes from assembly drawings, which every student here learns to read in first year.

The app is the workbench it is built on. White sheets lie on a light table. One dark bench holds what the page is about. Each course is a part with its own hue, so a student finds it before reading.

It must feel grown up and be quick to use. When the idea and clarity disagree, clarity wins.

## Five rules

1. **One message per screen.** The title says what matters most now. One sentence explains it. One filled button acts on it.
2. **Plain facts first.** Say "3 of 6 topics are ready" before showing any drawing.
3. **One number per message.** Never show the same progress as a score, a rate and a bar together. A bar and its sentence are enough.
4. **Colour has a job.** Teal means tap here. Brass means earned. Red means a problem. The hue of a course says which course it is. Nothing else uses colour.
5. **Progress never gets in the way.** It cannot block, delay or hide a class time, a mark or a file.
6. **Now, next, later.** What is over becomes one line at the end. It never stands above what comes next.

## Every new feature

This file is for what is built later as much as for what is here. Before a new page, part of a page or dialog is done, it has to pass this list:

1. Its title says the news, and one filled button acts on it.
2. It is built from the shared parts: `PageHeader`, `Bench`, `Block` or `FoldSection`, `CoursePart`, `Tag`, `TitleBlock`, and the components below. Only add a new one when none of them fits, and describe it here in the same change.
3. It has a bench only when it is about one object, and never two.
4. A course shows its part and hue wherever it is named in a list, a card or a grid, with its code or name beside it.
5. Colours are tokens. It looks right in light, in dark, and with the colours of a donor.
6. It works at 320px, by keyboard, and with reduced motion, and has its empty, loading and error states.
7. A new page is a line in `places.ts` with an `about`, and has a guide in `guides.ts`.
8. When it needs to break a rule, change the rule here first, and say why.

`pnpm lint` and `design.test.ts` check what a machine can check.

Do not add mascots, coins, confetti or "boss" wording. A student's own level and XP stay in view in the menu of every page, or the league, CGPA and focus time if they choose those. Apart from that, XP, levels, leagues and badges live in Practice and Profile, never on Today or a course page. The badges somebody shares also show on Students. XP may also show where it is earned: inside an open lesson, and while a student adds semester results. The course pages themselves stay free of it. In a page, show one of them at a time, as a plain sentence and at most one bar.

## Keeping it calm

Students said there was too much at once. Everything stays, but only what most of them need stands in front. The rest is one press away, behind a word that says what it is.

- **In front:** the one thing to do, and at most two other buttons beside it.
- **Behind one press:** what is needed now and then. A student's own lists are under Yours, ways to sort or filter behind Options, and their numbers and settings behind the gear.
- **Folded:** what is over, or what another page already says, such as old deadlines and the list of parts of the machine.
- **Never gone:** a feature may move, but it keeps its address and its name, and the place it moved to says what it is for.
- Before adding something to a page, say which of these it is. If it belongs in front, something else has to step back.

## Colour

| Token         | Light     | Dark      | Use                                  |
| ------------- | --------- | --------- | ------------------------------------ |
| `page`        | `#eef4f2` | `#0c181b` | The table: the background of the app |
| `sheet`       | `#ffffff` | `#14262a` | Sheets, menus, dialogs and inputs    |
| `ink`         | `#11292d` | `#e8f1f0` | Text and drawing lines               |
| `muted`       | `#52686c` | `#9db3b5` | Secondary text                       |
| `line`        | `#d3dddd` | `#294045` | Dividers                             |
| `dash`        | `#6d868b` | `#7f999d` | Dashed outline for unfinished things |
| `action`      | `#0b6e66` | `#6bd3c5` | Buttons, links, selected items       |
| `on-action`   | `#ffffff` | `#06201e` | Text on an action fill               |
| `selected`    | `#dff0ee` | `#1f383b` | Background of the selected menu item |
| `earned`      | `#a9721a` | `#d9a950` | Finished topics, days and parts      |
| `earned-soft` | `#f0d9a8` | `#d9a950` | Finished parts in the drawing        |
| `steel`       | `#dbe5e8` | `#2b4146` | Neutral parts in the drawing         |
| `danger`      | `#ae1134` | `#ff98a8` | Errors and destructive actions       |
| `danger-soft` | `#fbe4e8` | `#43232b` | Behind a short word in red           |
| `hue`, `tint` | see below | see below | Which course it is                   |

- **Sheets on a table.** The page and the sidebar are the table. What belongs together lies on one white sheet (`Block`, `FoldSection`, or the class `sheet`), with a thin line and no shadow. Inside a sheet, separate things with space or a thin line, never with another box or shade. A sheet inside a sheet or a dialog loses its frame by itself.
- On a sheet only these have a fill: what is selected (`selected`), a test, an exam or a deadline that is close (`warning-surface`), something from a course (`tint`), and the strip of drawing paper on a profile card. A faint grey is allowed for hover, loading and neutral tags.
- **The bench.** `Bench` is a dark drawing table, the same in light and dark. It holds the one object its page is about: the machine, the timer, the map, a countdown, the cover of a report. One on a page at most, and none when there is no such object. A list, a form or a table is never on it. Inside, the same tokens change by themselves, so a filled button is brass and text is pale. Never write its colours yourself.
- **Hues of courses.** `lib/courses/look.ts` gives every course a part and one of eight hues, and no two subjects of a semester share a hue. A sessional has the part and hue of its theory, hatched like something cut open. Put `hueOf(code)` on an element and use `text-hue`, `bg-tint` and `border-hue` inside it, `hatch` and `hatch-end` for a sessional, and `course-paper` behind a large part. The code or the name always stands beside it. A new course needs a line in that file, or a test fails.
- In code, `muted` is named `muted-foreground`, because shadcn uses `muted` for a surface.
- **Colours of donors:** `styles/colours.css` has five more sets that a donor can choose. Each turns the hue of the usual tokens and keeps their lightness. So use the tokens, never a hex value, and never say "teal" in the app. The hues of courses stay the same. Only a lesson may, because its drawings stay teal. There is no red or brass set, because those two have a meaning.
- Text needs a contrast of at least 4.5 to 1. Icons, outlines and fills need 3 to 1.
- `earned` is a fill, never a text colour. It does not reach 4.5 to 1 in light mode.
- Never rely on colour alone. Pair it with a tick, a label, or the solid and dashed difference.

## Type

One family: **Anek Latin**, with **Anek Bangla** for Bangla text so both match in chat and names.

| Role      | Size                    | Weight |
| --------- | ----------------------- | ------ |
| Title     | 36px, 28px on phones    | 660    |
| Section   | 18px                    | 620    |
| Body      | 16px                    | 400    |
| Secondary | 14px, the smallest size | 400    |

- The phone tab labels may use 12px. The focus timer may use a larger number. There are no other exceptions.
- Use sentence case everywhere. Do not use uppercase labels.
- Use figures of equal width for times, marks and counts.

## Space and shape

- Space comes from 4, 8, 12, 16, 24 and 32px.
- Page padding is 18px on phones and 30px on desktop. Page content is at most 1250px wide (`page-width`). The calendar, the timer, the map and the cover of Memories use everything. Sheets are 18px apart (`stack`).
- Buttons and inputs have 8px corners. Sheets, benches, cards and dialogs have 6px corners. Tags and parts have 4px or 8px corners. Filters and the timer's choices are pills.
- Use a grid of cards for what is opened one by one, such as courses and a student's own teachers. Use a table when people or things are compared or worked through, as in Students and Manage. A row that misses something is yellow there, and a card has a dashed line. A card is a sheet of its own on the table, or a thin line inside a sheet. It has no shadow.
- Use a list with thin dividers inside one sheet for everything else, and a table when things are compared. Never put a box inside a box.
- Only floating things (menus and dialogs) have a shadow.

## Menu

Five places, with the same names everywhere. A sidebar on desktop and a bar at the bottom on phones, which never holds more than five. The open place is marked in both, and the sidebar lists its pages under its name.

| Place    | What it holds                                                                                     |
| -------- | ------------------------------------------------------------------------------------------------- |
| Today    | The next thing to do and the machine, classes today, submissions, what to learn next, focus days  |
| Courses  | All courses, Report cover and All semesters, with a page for each course, lesson and note         |
| Practice | The focus timer, the question bank, the weekly championship, leagues and stats                    |
| Calendar | The class routine and all exams                                                                   |
| Family   | The Wall, students, teachers, staff, alumni on their map, the albums of Memories, storage, Donate |

**Manage** is a sixth place, below the five, only for those who run a series, its content or the app: Semesters, Users, Questions, Course teachers and Payments. Each person sees only the pages they may open. Phones have it behind the student's picture. Every page for running the app goes there, never into Profile or beside the pages of students.

Chat and the notifications follow in the sidebar. At its foot are your picture, your name and two numbers, which open Profile, and a gear. On phones Go to, Chat, the bell and your picture with your level are at the right end of the top bar, and the picture opens the same as the gear.

- **The gear** holds your stats, the quick switches and Sign out. It looks `selected` while admin editing is on.
- **Your stats** are only your level until you choose more with the sliders, such as league, CGPA and focus time. The first two stand under your name. The choice stays on the device. The list is `components/dashboard/stat-choice.ts`, and only holds what is loaded anyway.
- **Quick switches** are dark mode for everyone and admin editing for the administrator.
- **Top bar:** phones and tablets always have it, with the name of the open page on the left. On desktop it only appears when a page puts tools in it: the search and filters of people in Family, or the `Toolbar` of a full width page.
- There is never a second bar. On a phone the tools of a full width page take the place of its name. One icon without a border, at the left end, switches between the two, with a dot when something is unread. The tools come first, and it stays as the student left it.
- **Go to** finds what a student needs every day by its name: lessons, courses, syllabus topics, slides, books, notes, class tests, deadlines, people and pages. It is a row above the places in the sidebar. On phones and tablets it is a field in the top bar of every page, between the name of the page and Chat, and only its icon where there is no room. The tools of a full width page take its place too. Ctrl K opens it anywhere, but never over a running test or another dialog.
  - Before anything is typed it shows what is next today, the last four things opened from it, the courses and the pages. What was opened stays on the device, and one press clears it.
  - While typing, the group with the best find is on top. Each group shows four, and the rest after one more press. What is from this semester comes before the same from another one.
  - A sum or a unit, such as "sin(30) * 12" or "5 MPa to psi", gets its answer on top, and a press copies it. Angles are in degrees.
  - The last two rows look for the same words in the questions and the students. Those are too many to load here.
  - The server lists what can be found in `lib/go-to/data.ts`. Only name a student there whom Chat lists too.
- When the sidebar is collapsed, the logo opens it again. Until then the pages of a place are only on its own pages and in Go to.
- Nothing waits under More. Every page of a place is in the sidebar, and on phones in the menu that the name of the open page opens, each with a line that says what it is for. There is no third level of menu. Put the page students use most first.
- A place has at most eight pages. Before a ninth, make it a part of a page that is there.
- Moving between the pages of a place keeps the chosen series and semester.
- Profile has Look, with light or dark and the colours, and Settings, with page guides, admin editing, the Google account and signing out. What a setting does is explained there.
- The list of places and their pages lives in `components/dashboard/places.ts`.
- Hide tools that are not finished. Do not link to a "Coming soon" page.
- A place has one name in the menu, title, buttons and messages.

## Page layout

- Order: date or back link, title, one sentence, main button, then the sheets. Two to four facts about the page, such as the week or the number of students, stand beside the title in a `TitleBlock`, the corner of an engineering drawing. Pass them to `PageHeader` as `facts`.
- **The title says the news:** "Your lab starts at 10:50 AM", not "Today". When there is no news, it says what the page is for.
- **Main and side.** What the page is for stands in the wide column. What goes with it, such as your own numbers or a filter, stands in a column of 320px beside it (`rail`). Under 1152px it goes below.
- Every page shows its title, also the pages of Family. The calendar keeps it for screen readers because its week is the title. On phones and tablets, Users also keeps its heading for screen readers when the top bar already says Users. A waiting count still leads the page.
- **Short before folded.** First leave out what another page says. `Block` is a sheet that is always open. Only a part that is long and not always needed is a `FoldSection`. Its header sticks to the top while its part scrolls. What was folded stays folded on the device, and it says how much is in it. `FoldAll` closes many alike at once. Give each fold a `name` of its own, never fold the title, the main button or the search, and show what a search finds without its folds.
- Use one scroll area per page. On phones, the main button may stick above the tab bar.
- On desktop, use at most two columns of sheets. On phones, use one.
- Put rare actions in one "More" menu instead of a row of icons.
- When something can be a grid or a list, the grid is what opens. The list is one button away.
- The calendar has one `Toolbar`, which shows in the top bar. It is one row at every size and never wraps, so what has no room folds: first Today, into the dialog that the date opens, then the semester and the view, into Filters, and the words of buttons. Publish stands in the line that says nobody sees it yet, with `NoteActions`. Every other page, also the exam tables, puts its tools beside the title with `PageHeader`.

## Components

- **Bench:** `Bench`, described under Colour.
- **Block:** `Block`, a white sheet with a title and something small beside it, such as a link or a count.
- **Course part:** `CoursePart`, the drawing of a course on its tint. In a list it is 44px, on a card larger on `course-paper`. `CourseTag` is the code on its tint, where there is no room for the drawing.
- **Tag:** `Tag`, one or two words about the thing beside it. Plain for a fact, `on` for what is open, `test` for a test or a close deadline, `danger` for what is late. It is never a button.
- **Title block:** two to four facts in one dark frame, each with a label of one or two words.
- **Day line:** `DayLine`, the classes of a day as wide as they are long, in the hues of their courses, with a red line for now. Phones have them below each other.
- **Lesson card:** `LessonCard`, a lesson with the part of its course on squared paper.
- **Button:** one filled button per screen. Others are outlined or plain text. At least 44px tall on phones and 40px on desktop. The label says what happens, such as "Practise convolution".
- **Progress track:** one segment per topic. Finished is solid `earned`. Unfinished is an empty dashed outline. Use a plain bar above 12 topics. Always write the count beside it. The large theory card on All courses has segments up to 30. A sessional has one mark for each lab: attended is brass, missed has a red outline, the next one is marked, and later ones are dashed.
- **Topic row:** a square mark, the name, and one line of detail. Finished shows brass with a tick. Unfinished is dashed. The next topic has a teal name.
- **Teacher:** wherever a teacher is named, show their picture in a small circle before the name. Use `TeacherNames`, or `teacherOptions` inside a `Choice`. It is the full name, and only a narrow grid shows the letters of the timetable, such as "FRB". Without a picture the circle shows a person or their initials. The classes in the calendar and the timetable are the exception: only the name fits, and the picture is in the opened class.
- **Profile:** `ProfileCard`, the details of a person, the same on Students, Teachers, Staff and Alumni. On top is a strip of drawing paper (`drawing-paper`) with the picture over its edge. Below are the name and one line, such as a rank or a roll number, then the buttons, the details with an icon each, and badges with their names. Give it at most two buttons, both outlined: Message, then Challenge for a classmate or `FriendButton` for a student of another series. Whoever asks to be friends gets Accept and Decline instead. Students is a table with the open profile beside it on wide screens. Teachers starts with the student's own, as small cards with their courses, then everybody in rows. Staff are rows that start with what they can help with. Elsewhere, and on phones, a press opens the profile in a side panel. The red drop of the blood group is the only red that is not a problem.
- **Person card:** `PersonCard`, for accounts and teachers in the admin pages, with the picture, name and one short line. Tapping it opens a side panel with `PersonDetails` and the buttons.
- **Filters:** on the Students page they stand in a row above the people, the series first. A phone shows the series and one Filters button for the rest. A filter in use has the green outline. They are in the address, and one Clear takes them all away.
- **First visit:** `Welcome` asks a student for what is missing, over the page and full screen on a phone. It waits until nothing else has their attention, and "Do this later" keeps it away for a week.
- **Send intro:** in an empty chat with a senior, a junior sees the whole message before they send it.
- **Wall:** each post is its own sheet, the newest on top. A request for the blood of the viewer stands above everything until its donors are found, and the title of the page says so. Then comes a box with the student's own picture and "What's on your mind?", with Photos and "Ask for blood". A press opens a dialog, and the filled button there is Post. The red drop turns the same post into a blood request and adds the blood group and the donors. Closing the dialog keeps what is written. Up to four photos are in a post, and each opens on the whole screen. Beside the posts are the open requests and the room for photos.
- **Blood request:** a post with the blood group inside a red drop, and a place for each donor, which is dashed until somebody is found. Below is only what the viewer can do: apply, cancel their donation, or read why they can't apply. Its author sees everybody who applied, with Accept, then Mark completed. The number of a donor is only in Chat.
- **Storage:** the title says how much room is left. On the bench is one square for each photo that fits, filled for those that are there. What more room costs stands beside it.
- **Donate:** the title says how far it is to the next upgrade. The next three are steps on one line on the bench, with the total so far. Below, each service has its limits. A limit is a grey bar, and red with a word beside it from 80%. The votes and the thanks stand beside them. The administrator's part is at the end, folded except for what has to be checked.
- **Filters:** `FilterPills` for a few groups that each show a count.
- **Choosing one:** `Choice` for a short list, and `SearchChoice` for a long one, such as the teachers. A menu that filters or sorts is a `DropdownMenu`, with a tick at what is on.
- **Parts of a panel:** `Tabs`, for what changes in place, such as All and Unread. Views of a page with their own address are `ViewLinks`.
- **Pages of a list:** `PageLinks`. Phones only show which page it is, between the two arrows.
- **Uploads:** `Progress` with the count in words, while more than one file is sent.
- **Map of workplaces:** a flat world that fills the page as its bench, with `steel` land. Thin brass lines lead from RUET to each pin and grow once. A pin is a round picture, a city and a count. The list over its right side, or below it on phones, always has the same people. One finger moves the page, two fingers move the map, and the wheel only zooms with Ctrl.
- **Focus timer:** the whole page is the bench. The courses stand on the left of the dial, and who else is focusing and the week on the right. Phones have menus for them. It is one dial with a mark for each minute, which go out as time passes, the time in large figures, and one round button. Before it starts, the dial is a knob: turn it from 5 minutes to 2 hours, where the second hour has its own ring inside. The usual lengths stay below it as one press. The round button has a quiet one on each side: "Your sessions", and Break or Stop. Break turns the same dial to the break, from 1 minute to an hour, and Focus turns it back. After a session it turns to the break by itself, and after a break to the next session. "Extra", beside the usual lengths, lets the timer go on once its time is up: the dial then shows how much extra time is left, the figures count up with a plus, Stop is the round button, and a sound reminds the student every few minutes. It stops by itself at the limit they chose. The dial takes the room that is left, so the page never scrolls on a usual screen, and the figures grow with the dial and stay clear of its marks. Stopping keeps the full minutes so far. "Your sessions" opens the last seven days, to add, correct or delete some. A session of the timer that is made longer, or moved to another time, counts as added by hand and earns no XP. Everything else on the page stays quiet. Who else is focusing stands beside the dial, and on phones as small faces inside it that open the list. Those who end together with the student are "With you".
- **Floating timer:** while a session or a break runs, `FocusWindow` shows its time on top of every page but the timer's own, with pause and stop. It can be moved, also while it is hidden until only its time is left, and stays like that on the device. On a phone it starts as only its time. It never covers something to press: pages leave room for it at their end, and `data-bottom-bar` marks buttons along the bottom that it has to keep clear of.
- **Play icon:** marks every lesson, in a list, on a card, in a link and on a button that starts one. Use `LessonRow` for a lesson in a list.
- **Learn next:** at most two lessons on Today. The one that was begun last comes first, then the next one of each course. One line says why, such as "Class tomorrow".
- **Course page:** the part of the course, its code, title and teachers, with Start focus and Challenge beside the title and editing as icons. The title block has the student's own classes, marks and study. Then the next class test in two lines, then five tabs that stay on top: Lessons, Questions, Materials, Submissions and Syllabus. Their parts are sheets. On a small phone they scroll sideways. They change at once, each has its own address, and each remembers its place. One search at the end of their row looks through all of them, and shows what it finds under the names of the tabs. On phones it is one button that grows. Questions is only there for a theory of the student's own semester.
  - **The next class test** has the test fill: when and where it is, its teacher, and how many of its topics are ready. That line opens the topics. It is left out when no test is coming.
  - Before a class test, **Lessons** opens with only the lessons about its topics, and "All lessons" is one press away.
  - **Lessons** has the way to the next lesson on top, then the chapters, each with a grid of cards. Only the chapter with the next lesson is open, and all of them when there are six lessons or fewer. A card is the main drawing of the lesson, its title, its length or how far it is, and its topics. A topic opens its place in the syllabus.
  - **Questions** is the question bank of that course: how many are tried, one button to go on, then Topics, Semester finals and Class tests. A question opened here leads back here. Tests, search and saved questions stay in the bank, one link below.
  - **Materials** has three parts: the slides by teacher and chapter, the books, and the notes of students. Each folds into one line with its count, and all start closed. A link to a slide opens the slides, the way back from a note opens the notes, and what was just added opens its part. The chapters of the slides start closed only when there are many. Every student can add a note, so that button is always there. A note says whose it is and what it costs, and opens on its own with a way back to the course. Its owner finds the payments to check there.
  - **Submissions** is what to hand in, the next deadline on top, each with its PDFs. Deadlines that are over fold into one line. Only whoever runs the series can add one. Each has the student's own status, submitted or not, with one button.
  - **Syllabus** is one list by chapter. Topics stand on the left with their mark, and the lessons and slides to learn them from on the right. Phones put them below, stepped in. Only the chapter with the next lesson is open.
- **Machine sheet:** the bench of Today, with the plan on the left and the drawing on the right. A numbered parts list opens below them. Each row has the part, course, bar and count, and opens the course. A part is a dashed outline until its first topic or lab is done, then fills with brass from the bottom up. Theories are parts of the machine and fill with topics learned. Sessionals are what stands around it and fill with labs attended. Pointing at a part in the list or the drawing fades the others. The list is closed at first, and its button names the part that is pointed at. If a semester has no drawing yet, the parts of its courses stand there, each with its bar.
- **Focus days:** seven squares for the last seven days. There is no penalty or warning for a missed day. They stand in the side column of Today.
- **League table:** the three leagues as a ladder, and beside it the table: place, picture, name with one short line, and this week's XP with a bar. The student's own row has the `selected` background. A line across the table marks who moves up, and who moves down. List only students who earned XP this week, so nobody is shown with a zero.
- **Today:** the plan and the machine on the bench, then the classes of today, then what to hand in and what to learn. Beside those are the next class test and the focus days. A class that is on or starts within the hour is the plan. Otherwise it is the next class test, and then the side column has none. The bar of topics is left out once all of them are ready.
- **Submissions on Today:** the next deadlines, each with the part of its course and how far off it is. After three, the rest fold into one line. Those whose deadline is over are one line at the end, which opens with the last one on top. A row opens the Submissions of its course, and its button marks it as submitted, which takes it away. Undo is on the page of the course. Without any, the sheet is not there. A deadline is never among the classes.
- **Class in the calendar:** the tint and hue of its course, hatched when it is a lab, with four things in plain ink: title, code, room and teacher. A lab adds its half, and a class test "CT", topics and marks on the amber fill. Changed and cancelled stand out. Credits, pictures and attendance are in the opened class. An opened class test has its syllabus and marks, and one button to the page of its course. Whoever edits gets the form instead, with the way to the course under its title. A semester exam opens its course. The tick is only on the classes of today, and an absence always shows. A red line shows now.
- **Deadline in the calendar:** due in a class of its course, it is a chip on that class with its kind, in ink as "CT" is, and only an outline with a tick once the student submitted it. The class then keeps one line for its title. Every other one stands above the periods, with the exams, and its line is dashed, because it is still to do. Opened, both show what to hand in, its PDFs and the student's own status. A week with a deadline on Thursday or Friday shows its weekend by itself.
- **Class row:** time, course name, code and room, then the teachers. It opens the page of the course, and a class test the course with that test on top. "Open calendar" above the list leads to the calendar. On a phone, the classes of Today that are over fold into one line once there are two of them.
- **Question bank:** the title names the topic to go on with, and its next question is on the page. Below are the chapters with one square for each question: a tick was right, an arrow is worth another try, and dashed was not tried yet. The views are Topics, Semester finals and Class tests, and search is one button that grows. Beside it is the bench with Take a test, then Yours: what to try again, saved questions, tests, challenges and reported mistakes, and each of those is a page with a way back. The lessons are one link to the page of the course. That this is a beta stands with the solutions.
- **Question list:** one row for each question, with its formulas drawn, its topic and the years it was asked. Answers are never in the list. A row opens a side panel, where seeing the answer is its own step.
- **Question to practise:** where it was asked in one quiet line with Save and Report as icons, the question at reading size, then one button. The lesson on its topic is a strip at the end. The solution opens below it, never beside it. Drawings sit on white in both themes, and open on their own to zoom in. Reading them all, only those of semester finals or class tests, only the quick or the written ones, and other topics are behind Options, which says when some questions are left out.
- **Questions to read:** the whole paper or topic under each other, numbered, with one button that stays on top to open or close every solution. Each question keeps its own small buttons below it: solution, save, report.
- **Lesson:** a flat stage with a thin line around it: the formula on top, one drawing, and the words that are said below it. Point at a part by fading the others. Only what moves in the drawing is teal, such as a current. One step of the lesson is open at a time. The progress bar and the buttons belong to the frame, and the drawing is only as large as the screen has room for, so nobody scrolls to pause or to seek.
- **Running test:** the name, the time left and Finish stay on top while the questions scroll. No guide opens over it.
- **Challenge button:** `SendChallenge`, always outlined, wherever a student thinks of a course or a classmate: a course, the question bank, Students and Chat. It is not on Today, where one thing comes first. On a course it is beside the title, and in the question bank under Yours. Its panel starts with the course and the classmates of the place it was pressed in, and asks for what it can't know. It loads them itself, so a page only has to place it.
- **Challenge:** one title says how it stands, such as "Waiting for Rafi Karim" or "You won". Below it every player has a row with their picture and how far they are, the best on top, and the student's own row in `selected`. Marks of others only show once the student has finished. Nobody is called a loser.
- **Running championship:** the same as a running test. A lost connection is one quiet line under the time, and the answers are sent again by themselves, also from any other page. Until 10 PM it never says how it went.
- **Dialog and side panel:** one shared height limit, 88% of the screen, with the actions always visible. Full screen on phones. In a side panel, put what scrolls in `SheetBody` and the buttons in the `SheetFooter` at its end. An error goes in the footer too, beside the button that was pressed.
- **Select, card, badge and table:** use the shared component in `components/ui/`. Do not style a raw element. For a simple list of options use `Choice`, which also shows its value while the page loads. A lint rule blocks raw selects, custom text sizes and capital letter labels.
- **Unsaved changes:** what is changed in the calendar, the timetable, the class tests or the exams shows at once, but only to its editor. `SaveBar` stands along the bottom as long as there is something to save: how many changes, Undo, Discard and one filled "Save changes". The button of a form there says "Add" or "Update", never "Save". What is wrong is said in the form, before saving. Other pages show one quiet line that leads back.
- **Asking first:** use `ConfirmAction` before deleting something, never the browser's own pop up. The button that opens it is plain red text, not a red block.

## States

- **Empty:** say what will appear and offer the next step.
- **Not for you:** say who the page is for and offer a way back with `NoAccess`. Do not send people away without a word.
- **Loading:** keep the layout in place with skeletons.
- **Error:** say what failed and how to fix it, next to where it happened.
- **Saved:** change the thing itself. Do not add a message for small changes.

## Notifications and toasts

- The bell holds the record. Everything a student was told is in its list, with All and Unread filters, Mark all as read and Clear all.
- A toast is for something that arrives from elsewhere while the student is doing something else. Never use one to confirm what the student just did on the page. Undo stands where the thing was, not in a toast over it.
- All toasts look the same. Use `NoticeToast`. More than two at once become one.
- Put the next step in the notification itself, such as Mark absent or Add marks, and show the result in the same place.
- Chat messages stay quiet while Chat is open.

## Page guides and hints

- Only two things may open by themselves: a page guide, and on Today every two weeks the request for a donation (`donation-ask.tsx`). Never both on one day, and never over something else. The request is small on a phone too, and "Not now" is always there.

- The first visit to a page lights up a few things on it, one at a time, and says what they do. The rest of the page is dimmed. Three steps at most, and only for things the page can't explain itself.
- At most one guide a day opens by itself, so nobody who looks around is stopped on every page. The others wait for a later visit.
- It shows once on each device, can always be skipped, and waits while the student is typing or has something open. The switch on the Profile page turns guides off, or replays all of them without waiting.
- Every new page or tab gets a guide in `components/guide/guides.ts`. Point at things with a `data-guide` name.
- While a page loads, one hint about that page shows under the skeletons. It must be true and useful, never a joke.

## Motion

When a topic is finished, its segment and its part fill once, in 300ms. That is the only celebration. In a lesson the drawing may change with the voice, and a current may run along a wire. Menus and dialogs may fade or slide for up to 200ms. The light of a page guide may take 350ms to move, and pulses twice. With reduced motion, changes are instant.

## Accessibility

- Every control works by keyboard, shows a clear focus ring and has a name.
- The machine drawing is decorative for screen readers. The parts list carries the same facts as text.
- Touch targets are at least 44px on phones.
- Pages work at 320px wide without sideways scrolling, except the calendar and exam tables.

## Calendar and exam tables

- A phone shows a student one day as a list, with the seven days on top. Whoever edits keeps the weekly grid at every size, and phones scroll it sideways with day and period headings fixed.
- A whole week fits on a screen of 1440 by 900. Thursday and Friday share one narrow column while nothing takes place there. What is over steps back.
- A thin line marks each period. Classes are blocks with 4px corners and a small gap between them.
- Only the calendar scrolls inside itself. The exam tables scroll with their page.
- The timetable also shows the class tests of the semester by week, and the days until the exams.

## Sign in

Keep the split page: the roll form on one side with seven cells grouped 2, 2 and 3, a separate Google button, and an illustration on large screens only. The form is at most 384px wide.

Under the cells stands what they mean: series, department and you.

Never ask if someone is new. The roll number tells us: a password box for an existing account, the Google button for a Google student, the new account form for a roll we have not seen, or a note when the series is not set up.

The illustration tells the landing page story, one year at a time, with the same people and colours. It moves on by itself, can be paused, and stays still when the device asks for less motion.

## Memories page exception

The albums in Family are there to be looked at, so the photos are the design and everything else steps back. The styles are in `memories.module.css`.

- The cover is as wide as the page, and a rail beside the photos leads to each year.
- The cover shows one photo at a time, slowly moving, with the name of the series large over it. A button holds it still.
- Photos keep their own shape, in rows of one height with a thin gap. No frames, shadows or cards. A caption shows only on hover or focus, and in the open photo.
- A photo comes out of its own blurred copy while it loads, and rises a little when it scrolls in.
- The open photo has the whole screen, in both themes dark, with its own colours glowing softly behind it. It grows out of its place in the album and goes back into it.
- While the album plays, the buttons fade until something moves.
- With reduced motion nothing moves by itself, and photos change at once.

## Landing page exception

The public landing page (`/`) tells Arif's story in full screen scenes, so it may use illustration, 3D and scroll driven motion, and its own type and colours.

- On wide screens three facts from the app's own data hang on the gears of the opening. Never write a number there that the app does not have.
- Keep native scrolling. Pin a scene with sticky positioning, and let every puzzle solve itself when the visitor scrolls on.
- Skip the site header. Show Sign in in the hero, as a floating button once the hero scrolls away, and at the end. The floating button steps aside while words pass below it.
- Take course codes and titles from `data/curriculum.json`, and set each scene in the year that teaches its topic.
- Make every interaction work by pointer, touch and keyboard.
- With reduced motion or a short viewport, show the same scenes unpinned. On phones, load 3D only when requested.
- Keep scene colours in the landing page's CSS modules and SVGs, not in the shared theme.
