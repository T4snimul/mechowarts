# 0010. Class calendar in Google Calendar

**Date**: 2026-12-29
**Status**: In Progress

## Summary

A student adds a Google address and sees their class calendar in Google Calendar, on every device they use it on. The app owns one calendar for each half of a series and shares it with them to read. When a representative changes a test or a class, the app changes that one calendar, and everyone sees it. It costs nothing, and the app never opens a student's own Google account.

## Context

Students look at Google Calendar anyway, with their own reminders. The calendar of the app is only seen by those who open the app. A copy that has to be loaded by hand goes out of date, and a class that moved is exactly what matters.

Everyone in one half of a series has the same tests, classes and exams. Nothing in the calendar is personal. Representatives make a few changes a week, and a semester has about 300 events for each half.

The app runs on Vercel without a job that is always on. Google can be slow, refuse a call, or limit how many people a calendar is shared with. None of that may slow down or stop a representative who saves.

## Requirements

**User stories**:

- As a student, I want my classes and tests in Google Calendar, so that I see changes where I already look.
- As a representative, I want to save once in the app and not think about Google.
- As the administrator, I want to turn it on for one series at a time.

**Acceptance criteria**:

- **AC-1**: Each half of a series that is turned on has one Google calendar, such as "Mechowarts 24, 1st 30". It holds what a student of that half may see in the app, and nothing that is not published.
- **AC-2**: It holds class tests with a date, lab finals, the viva and semester exams first. Classes, labs and vacations come after that, in the same calendar.
- **AC-3**: An event says what it is, the course, the time in Dhaka, the room, the teacher and the topics, and links to the app. It never holds anything about a student.
- **AC-4**: A saved change is in Google within a minute when Google answers. Saving in the app never waits for Google and never fails because of it.
- **AC-5**: What is cancelled, taken away or not published any more is removed from Google. If it comes back in the app, it comes back there.
- **AC-6**: When Google fails, or the app stops halfway, the next try finishes the work. Nothing is there twice.
- **AC-7**: A student adds one Google address, of Gmail or of RUET, in the settings of Profile. They can change it or remove it. They get a link that adds the calendar. Google sends no email.
- **AC-8**: While Google has not shared it yet, the page says so and that nothing has to be done. It is tried again by itself.
- **AC-9**: A student who is moved to another half or series gets that calendar and loses the old one. Whoever removes the address, or loses the approval of their roll account, loses access, and the address is deleted.
- **AC-10**: Only the student sees their address in the app. The administrator sees how many use it, not who.
- **AC-11**: Only the administrator turns a series on. Series 24 is the first. Elsewhere the setting is not shown.
- **AC-12**: When a semester ends, what is over stays in the calendar and what was still to come goes. The next semester uses the same calendar, so nobody adds it again.
- **AC-13**: Without the Google keys the app works as before, and the setting is not shown.

**Not in it**: changes made in Google, marks or attendance, what a student plans for themselves, and reminders set by us. Each student sets their own in Google.

## Options considered

### Option 1: Shared calendars that the app owns

**Pros**: one write for a change, however many students read it. No access to anyone's account. Works for roll accounts too.

**Cons**: Google limits sharing, and does not say how much for a free account. A student has to press a link once.

### Option 2: Each student connects their Google account

**Pros**: the calendar is there without a link, and we could set reminders.

**Cons**: every change is written once for each student. The app would keep the keys to everyone's calendar, and Google may want to review it.

### Option 3: A calendar address to subscribe to

**Pros**: the least to build, and it works in other calendar apps.

**Cons**: Google often loads it only every 12 to 24 hours. A class that moved this morning would be wrong all day.

## Decision

**Chosen option**: Option 1, shared calendars that the app owns.

- **Google is compared with the app, not told about each change.** A sync works out every event that should be there, lists what is there, and changes only the difference. So it does not matter which save started it, or if the last one stopped halfway.
- **The version of the semester says if there is something to do.** Every save raises it already. A calendar that has another semester or version than the active one is behind.
- **No timer.** A save starts the sync after its answer is sent. If that fails, the bell of the next student online tries again, as settling does elsewhere in the app.
- **One calendar for exams and classes**, as the owner chose. Reminders and hiding then apply to both.
- **Cancelled means gone**, as the owner chose. The bell of the app still tells students.
- **`fetch`, not Google's package.** Eight simple calls do not need a large dependency.

**Implementation skills**: `drizzle-orm-patterns` (`giuseppe-trisciuoglio/developer-kit`, `.agents/skills/drizzle-orm-patterns/`) · `neon-drizzle` (`neondatabase/ai-rules`, `.agents/skills/neon-drizzle/`) · `shadcn` (`shadcn-ui/ui`, `.agents/skills/shadcn/`)

## Rationale

Nothing in the calendar is personal, so a copy for each student buys nothing and costs a key to each account. The slow refresh of option 3 fails at the one thing this is for. The risk of option 1 is the sharing limit. The administrator turns on one series at a time, and a share that is refused waits and is tried again, so the limit makes somebody wait and breaks nothing.

## Feature design

**Data model**:

| Table                    | Holds                                                                                                                                             | Rules                                                                                   |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| `google_calendars`       | `series_code`, `lab_group`, `calendar_id`, `semester_id` and `semester_version` that Google has, `synced_at`, `busy_until`, `retry_at`, `problem` | One row for each series and half. A row means the series is on. Deleted with its series |
| `google_calendar_people` | `roll`, `email` (empty once it is to be removed), `shared_email` and `shared_calendar_id` that Google has, `retry_at`, `problem`, `updated_at`    | One row for each roll. Deleted once nothing is shared any more                          |

`calendar_id`, `semester_id`, `semester_version` and everything after them may be empty. `semester_id` has no link to `semesters`, because a draft can be deleted.

**What is behind**:

- A calendar, when the active semester or its version is not what the row says.
- A person, when `email` and the calendar of the half they study with are not `shared_email` and `shared_calendar_id`. `student_placements` decides the half, and then the roll.

**Actions**:

| Action                  | Who               | Input        | Gives                      | Main errors                                                         |
| ----------------------- | ----------------- | ------------ | -------------------------- | ------------------------------------------------------------------- |
| `saveCalendarAddress`   | A student         | `email`      | The link, or that it waits | Not an email address, or the series is not on                       |
| `removeCalendarAddress` | A student         | nothing      | nothing                    | None. If Google fails, the address stays only until it is taken off |
| `turnOnGoogleCalendar`  | The administrator | `seriesCode` | nothing                    | On already, unknown series, no keys                                 |
| `syncCalendars`         | The app itself    | series       | nothing                    | Writes `problem` and `retry_at`, and never throws into a save       |

**One sync of a calendar**:

1. Take the row by setting `busy_until` three minutes ahead, only if nobody has it. Otherwise stop.
2. Create the calendar when there is no `calendar_id`, with the time zone of Dhaka.
3. Read the active semester once, and work out the events.
4. List the events in Google from the first teaching day or today, whichever is earlier.
5. Add, change and remove the difference, at most three calls at a time, and one half after the other. With ten at a time Google answered `rateLimitExceeded`. A whole semester takes about a minute for each half, so a first sync goes on with the next try. Remove what is not wanted only if it is of this semester or still to come.
6. Write the semester and version that were read in step 3. If the version is newer by now, go again.
7. Share with and take off the people who are behind.
8. Give the row back. After 40 seconds stop where it is, and let the next try go on.

**Value sourcing**:

| Value                             | Source                                                                                                                                                                                                                                                               |
| --------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Tests, lab finals, viva and exams | The list that `overview()` makes for Today, moved to a function of its own, so both always agree                                                                                                                                                                     |
| Classes and labs                  | `classesOf`, from `buildWeekEntries` for every week up to the last exams, with the half from `groupsOverlap`                                                                                                                                                         |
| What is published                 | `visibleTests`, `calendarFinals(data, false)` and `routinePublishedAt`                                                                                                                                                                                               |
| Name of an event                  | `EEE 2287 MZH` for a class, `Lab: EEE 2288`, `CT: EEE 2287 MZH`, `Final: EEE 2287`, `Lab final: EEE 2288`, `Viva`, or the name of a vacation. What is due in a class comes after it, as in `EEE 2287 MZH + Assignment`. A teacher without letters has the whole name |
| Id of an event                    | The start of a SHA 256 of the semester and the key of the item. The same item always has the same id                                                                                                                                                                 |
| If an event changed               | A SHA 256 of its text and times, kept as a private property of the event in Google                                                                                                                                                                                   |
| A test without a time             | An event for the whole day                                                                                                                                                                                                                                           |
| End of the viva                   | One hour after its start, because the app only knows the start. The event says so                                                                                                                                                                                    |
| Half of a student                 | `access.ownSeries` and `access.ownGroup`                                                                                                                                                                                                                             |
| The link to add it                | `https://calendar.google.com/calendar/render?cid=` and `calendar_id`, encoded                                                                                                                                                                                        |
| Links back to the app             | `siteUrl`                                                                                                                                                                                                                                                            |

**Rules that always hold**:

- Only one sync writes to a calendar at a time.
- An event is only ever changed if the app made it. The scope of the key allows nothing else.
- An address is shared to read, never to write.
- If two rolls gave the same address, taking one off leaves the access of the other.

**Security**:

- The key of the Google account stays on the server and is never written to a log. It can only manage calendars the app made, and who the calendars of that account are shared with.
- `saveCalendarAddress` takes the roll from the session, never from the form.
- We do not check that an address belongs to the student. A wrong one gets no email and only sees a timetable.
- Logs name the calendar and the error, never an address.
- The privacy page changes with it. It says today that this is not open yet.

**When Google refuses**:

| Answer                             | What happens                                                                                                                                              |
| ---------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Too many calls, or Google is down  | Three tries that wait longer each time, then again after 5 minutes                                                                                        |
| Sharing limit reached              | The person waits an hour. Events are not held up by it                                                                                                    |
| The address has no Google account  | Google does not say so, it accepts any address. So the page shows the saved address beside the link, and says to check it when the calendar does not open |
| The key does not work any more     | Nothing is tried for an hour. The Admin page says that Google has to be connected again                                                                   |
| The calendar was deleted in Google | A new one is made and shared again. Students have to press the link again                                                                                 |

**On the page**:

- **Profile, in Settings:** a row "Google Calendar". It opens a panel with the address, one button to save, and then "Add to Google Calendar" as the one filled button. Remove is plain red text.
- **Calendar:** a line to that setting at the end of Filters, for a series that is on.
- **Admin, Semesters:** "Turn on Google Calendar" for a series. Then how many students use it, when it was last up to date, and a problem if there is one.
- A page guide and a hint, as every new part gets.

**Configuration**:

- `GOOGLE_CALENDAR_CLIENT_ID`, `GOOGLE_CALENDAR_CLIENT_SECRET`, `GOOGLE_CALENDAR_REFRESH_TOKEN`: the key of the Google account that owns the calendars. In `.env.local` already. Needed in Vercel before it is turned on there, for Production only.

**Critical test scenarios**:

- A class test moves to another day. One event changes, and nothing else is written. **AC-4**
- Google fails in the middle of the first sync. The next one adds only what is missing. **AC-6**
- Two representatives save at once. One sync runs, and Google ends with the last version. **AC-4**, **AC-6**
- A test is cancelled, then planned again. It goes, and comes back once. **AC-5**
- A student is moved to the other half. **AC-9**
- Something is not published. It never reaches Google. **AC-1**
- A student of a series that is off, and a representative who tries to turn one on, are refused on the server. **AC-11**

## Build plan

1. Try what Google does not write down, with a calendar for testing. For **AC-5**, **AC-7**
   - **Done.** Adding an event twice with the same id answers 409, so nothing is there twice. A removed event also answers 409 when it is added, and comes back when it is updated. Removing it twice answers 410, which counts as done.
   - **Done.** Google shares with an address that has no Google account without an error.
   - **Done.** `https://calendar.google.com/calendar/render?cid=` and the encoded id of the calendar adds it for whoever it is shared with. An event that moved in Google moved on the phone too.
   - Still to try with the first students: the link on an iPhone.
2. The two tables, the calls to Google, and the events of tests and exams, with tests. Satisfies **AC-1**, **AC-3**, **AC-6**, **AC-13**
3. The sync after a save and from the bell, and turning a series on in Admin. Satisfies **AC-4**, **AC-5**, **AC-10**, **AC-11**, **AC-12**
4. The address in Profile, the sharing and the link, moving and losing access, and the privacy page. Satisfies **AC-7**, **AC-8**, **AC-9**, **AC-10**
5. Turn on series 24, and watch it for a few days with a few students. Satisfies the first part of **AC-2**
6. Classes, labs and vacations. Satisfies **AC-2**

## Consequences

**Good**:

- One change is one write, for ten students or for a thousand.
- A calendar that went wrong puts itself right with the next sync.

**The price**:

- If the Google account is lost or locked, every calendar stops. Its password and its codes for signing in have to be kept safe by more than one person.
- Google may slow down sharing when many join on one day.
- With everything in one calendar, a reminder for tests also rings for each class.
- Renaming a teacher or a course reaches Google only with the next change to that semester.
- When nobody has the app open, a failed sync waits until somebody does.

**To know**:

- The migration has to run before the code goes live. It only adds two tables.
- When the code writes events in another way, Google only gets them once `semester_version` in `google_calendars` is emptied. Do that after the new code is live, and the next bell syncs.
- A copy of the app with its own database makes its own calendars. The keys belong in Production only. Where the address of the app does not start with https, they are not used, so a computer of ours never writes to the calendars.

## Follow-up

- [ ] Turn on the other series, one at a time, once 24 has worked for a while.
- [ ] Ask students if they would rather have classes in a calendar of their own.
