# 0012. Submissions

**Date**: 2026-12-29
**Status**: In Progress

## Summary

The page of a course has a Submissions tab with what students hand in, such as an assignment or a lab report. Class representatives and the administrator add it with a deadline and PDFs. The deadline is in the calendar.

## Requirements

- **AC-1**: The page of every theory and sessional that has started has a Submissions tab. It lists what is due, the next deadline on top, and folds what is over.
- **AC-2**: A representative adds one to a course of their own series, and the administrator to any, while admin editing is on. Content managers and students only read. The server checks it again.
- **AC-3**: A submission has a title, a kind (assignment, lab report, project or something else), a deadline, a few details, and up to 5 PDFs of 4 MB each.
  The deadline is a teaching week and a day, or a date, and a time. Choosing one shows the other. Only the date is saved, so it stays when a vacation moves the weeks after it. The time can be the start of a period, and the list of periods names the class in each.
- **AC-4**: The PDFs are in the private Cloudflare R2 bucket. Only who can open the course can open them.
- **AC-5**: The deadline shows in the calendar in every view, on Today above the classes until the student submitted it, also when it is over, and in Google Calendar for a series that has it. A change or deletion shows there too.
  One that is due during a class of its own course is a chip on that class, such as "Assignment", as "CT" is on a class test. In Google the name of the class ends with "+ Assignment". Every other one stands above the periods, and is an event of its own in Google.
- **AC-6**: When a PDF can't be saved, the submission stays, and only the PDFs that failed are sent again.
- **AC-7**: Deleting a submission, its course or a draft semester deletes its PDFs. An archived semester can be read and not changed.
- **AC-8**: Opened in the calendar, a deadline shows what to hand in, with its details and PDFs, and the student's own status: To Do, To Submit (finished but not handed in), or Submitted. Each student sets it for themselves, there, on Today or on the page of the course, and nobody else sees it. What is submitted leaves Today.
- **AC-9**: Once a lab is over, its course has a lab report, "Exp 1 Report" for the first lab, due when the next lab of the same half starts. Representatives and administrators can edit or remove automatic reports before the lab ends. Saving an edit makes the report visible immediately. Restoring a removed report uses the current timetable and normal release time, without previous edits or PDFs.
- **AC-10**: Editors can manage submissions from a calendar entry or standalone deadline. A class shows work due during it and the report for that lab. New work defaults to the selected date and time. Save or discard pending timetable changes first.

**Not in it**: students handing in their own work, news in the bell, choosing one half of a series for what somebody adds, and a list for representatives of who submitted what.

## Decision

- **Its own action, not `SaveBar`.** A plan in the browser is kept as text, and can't hold a file.
- **Details first, then each PDF** through `POST /api/submissions`. Vercel stops a request at 4.5 MB, so one PDF for each request, and at most 4 MB.
- **A PDF opens through the app.** `GET /api/submissions/files/[id]` checks who asks, then sends them to a link of the storage. The file itself never passes Vercel. Whoever passes that link on shares the PDF for up to two days.
- **Deadlines are in the rows that a series shares**, so they cost no query of their own, and a change raises the version of the semester. That also starts the sync with Google. In Google, an event ends at the deadline and starts 30 minutes before it.

- **The class of a deadline comes from its date and time.** Nothing else is saved, so when that class moves, the deadline stands on its own again.
- **Lab reports are worked out from the timetable** in `labReports`, and have no row until somebody changes one. So nothing has to run after a lab, a cancelled lab has no report, and a moved lab takes the deadline with it. Each half numbers its remaining reports from 1. Removing or restoring a report renumbers later default titles without changing deadlines or custom titles. A report can be due at the lab final. The last lab has no next one, so it has no report: add it by hand.
- **Always read them with `submissionsOf`.** `data.submissions` has only the rows, also those that keep a deleted report away.
- **Google has "+ Lab report" on every lab from the second one on**, also those still to come, because a sync only runs when the semester changes.

## Data

| Table                           | Main fields                                                                          | Rules                                                                                                  |
| ------------------------------- | ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------ |
| `submissions`                   | `course_id`, `kind`, `title`, `details`, `due_date`, `due_time`, `version`           | Deleted with its course                                                                                |
| `submissions`, for a lab report | `lab` (as in attendance), `lab_group`, `at_next_lab`, `removed`                      | `at_next_lab`: the deadline follows the next lab. `removed`: the report was deleted                    |
| `private_submissions`           | `user_id`, `course_id`, `item` (the submission, or the lab of a report), `submitted` | No row means To Do. `submitted` is false for To Submit and true for Submitted. Deleted with its course |
| `submission_files`              | `submission_id`, `name`, `bytes`                                                     | Deleted with its submission. File: `submissions/<id>`                                                  |

All PDFs together may use 1 GB, so that with albums (5 GB) and notes (3 GB) they stay inside the 10 GB that are free.

**To know**: run `pnpm db:migrate` before the code goes live. Every page that loads a semester reads `submissions`. Afterwards, empty `semester_version` in `google_calendars` once, so that Google gets the new names (spec 0010).
