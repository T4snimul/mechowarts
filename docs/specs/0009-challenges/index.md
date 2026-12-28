# 0009. Challenges

**Date**: 2026-12-28
**Status**: In Progress

## Summary

A student sends classmates the same questions from the question bank. Each of them answers when it suits them, against the clock. When the last one is done, everyone who played sees who knew most.

## Requirements

- **AC-1**: A student challenges one to five classmates to 5, 10 or 20 short questions of a course, on the whole of it or on some topics, a minute and a half each.
- **AC-2**: Everyone gets the same questions. Those that none of the players has tried come first.
- **AC-3**: Classmates are those who study with the same series, also after a re-add. This is checked on the server.
- **AC-4**: The bell and a push tell the invited ones. The question bank shows a line until they start or say not now.
- **AC-5**: Each player starts once, before 10 PM on the third day. Whoever starts in time gets the whole time. It is an ordinary test from there: answers are saved at once, survive a lost connection, and count for "To try again".
- **AC-6**: Nobody sees the marks of others before they have finished themselves. Until then a challenge only says who is done.
- **AC-7**: Only the players can open a challenge. For anyone else it is not there.
- **AC-8**: More right answers win. Equal marks share a place, and speed never matters.
- **AC-9**: It is over when nobody can play any more, also when somebody said not now, never started or closed the page. Everyone who played hears how it went, once.
- **AC-10**: Whoever sent it can call it off until somebody else has started. At most five of their own are open at once.
- **AC-11**: While a championship covers the course, no marks are shown and nothing ends before 10 PM.
- **AC-12**: "Challenge again" sends the same players other questions on the same topics.
- **AC-13**: Challenges pay no XP.
- **AC-14**: The button is on Today, on a course, in the question bank, on People and in Chat. The panel always has a course to choose, from those of the semester with at least five short questions. Pressed from a course, that one is chosen already. Pressed from a classmate or their conversation, or from a private group with at most five classmates in it, they are ticked already.
- **AC-15**: A page does not load the courses and classmates for it. The panel asks for them, and the button already does when somebody reaches for it.

## Decision

- **Each when it suits them, not all at once.** Classmates are rarely free at the same minute, and a lost connection would decide a race. Those who sit together can still start together, and the page follows along.
- **A challenge is a list of questions, and what a player answers is a mock test.** Time, saving, lost connections, marking and solutions are the ones that are there already.
- **Only short questions.** The computer marks them, so nobody gives themselves marks in a contest.
- **No XP.** Friends could trade it, and mock tests pay none either.
- **Solutions open for each player right after their own test.** Learning from it is the point. Somebody could pass answers on, and would win nothing but the evening.

## Data

| Table               | Holds                                                                          | Rules                                                     |
| ------------------- | ------------------------------------------------------------------------------ | --------------------------------------------------------- |
| `challenges`        | who sent it, course, topics, its questions, when it closes and when it settled | Deleting it deletes its players, never anybody's test     |
| `challenge_players` | one row for each player, with their test or when they said not now             | One row for each roll and challenge, one test for one row |

News is in `bell_news`, under `challenge:` and the id. An invitation goes once the student starts or says not now.

## Actions

| Action             | Who             | Main errors                                                                 |
| ------------------ | --------------- | --------------------------------------------------------------------------- |
| `sendChallenge`    | Any student     | Somebody of another series, fewer than 5 short questions, five open already |
| `startChallenge`   | A player        | Over, or another test is running. Pressing twice opens the same test        |
| `declineChallenge` | An invited one  | Started already                                                             |
| `callOffChallenge` | Whoever sent it | Somebody else has started                                                   |

`settleChallenge` marks tests that ran out of time and tells everyone the result. It runs after each test, when a player opens the challenge and when their bell loads, so no timer is needed.

## Build plan

1. **Done.** Tables, rules, actions and settling. Satisfies **AC-1** to **AC-3**, **AC-5** to **AC-11** and **AC-13**
2. **Done.** The sheet, the page of a challenge, the list, the line and the bell. Satisfies **AC-4** and **AC-12**
3. **Done.** The button beyond the question bank, with its own courses and classmates from `GET /api/challenges`. Satisfies **AC-14** and **AC-15**

## Consequences

- The migration has to run before the code goes live, or the question bank and the bell fail. It only adds two tables.
- The bell asks once more for each student and minute. It finds nothing for whoever has no open challenge.
- Someone who never plays holds a challenge open for up to three days.
