# 0012. Submissions

**Date**: 2026-12-29
**Status**: In Progress

## Summary

The page of a course has a Submissions tab with what students hand in, such as an assignment or a lab report. Class representatives and the administrator add it with a deadline and PDFs. The deadline is in the calendar.

## Requirements

- **AC-1**: The page of every theory and sessional that has started has a Submissions tab. It lists what is due, the next deadline on top, and folds what is over.
- **AC-2**: A representative adds one to a course of their own series, and the administrator to any, while admin editing is on. Content managers and students only read. The server checks it again.
- **AC-3**: A submission has a title, a kind (assignment, lab report, project or something else), a deadline, a few details, and up to 5 PDFs of 4 MB each.
  The deadline is a teaching week and a day, or a date, and a time. Choosing one shows the other. Only the date is saved, so it stays when a vacation moves the weeks after it.
- **AC-4**: The PDFs are in the private Cloudflare R2 bucket. Only who can open the course can open them.
- **AC-5**: The deadline shows in the calendar in every view, on Today on its day, and in Google Calendar for a series that has it. A change or deletion shows there too.
- **AC-6**: When a PDF can't be saved, the submission stays, and only the PDFs that failed are sent again.
- **AC-7**: Deleting a submission, its course or a draft semester deletes its PDFs. An archived semester can be read and not changed.

**Not in it**: students handing in their own work, news in the bell, and a deadline for only one half of a series.

## Decision

- **Its own action, not `SaveBar`.** A plan in the browser is kept as text, and can't hold a file.
- **Details first, then each PDF** through `POST /api/submissions`. Vercel stops a request at 4.5 MB, so one PDF for each request, and at most 4 MB.
- **A PDF opens through the app.** `GET /api/submissions/files/[id]` checks who asks, then sends them to a link of the storage. The file itself never passes Vercel. Whoever passes that link on shares the PDF for up to two days.
- **Deadlines are in the rows that a series shares**, so they cost no query of their own, and a change raises the version of the semester. That also starts the sync with Google. In Google, an event ends at the deadline and starts 30 minutes before it.

## Data

| Table              | Main fields                                                                | Rules                                                 |
| ------------------ | -------------------------------------------------------------------------- | ----------------------------------------------------- |
| `submissions`      | `course_id`, `kind`, `title`, `details`, `due_date`, `due_time`, `version` | Deleted with its course                               |
| `submission_files` | `submission_id`, `name`, `bytes`                                           | Deleted with its submission. File: `submissions/<id>` |

All PDFs together may use 1 GB, so that with albums (5 GB) and notes (3 GB) they stay inside the 10 GB that are free.

**To know**: run `pnpm db:migrate` before the code goes live. Every page that loads a semester reads `submissions`.
