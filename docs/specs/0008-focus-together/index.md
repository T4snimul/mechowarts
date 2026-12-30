# 0008. Focus together

**Date**: 2026-12-28
**Status**: In Progress

## Summary

Students of a series can see who is focusing now, join them with one press, and finish at the same moment. Each timer stays the student's own. The same work makes the whole app answer faster, because a slow page breaks the very focus the timer is for.

## Requirements

Together

- **AC-1**: The focus timer lists who else of the student's series is focusing now: picture, name, course and the minutes left. It is up to date within 20 seconds while the page is on screen.
- **AC-2**: Join starts a timer of the student's own that ends at the same second. It counts the minutes from then on, rounded up, and earns XP like any other.
- **AC-3**: With less than 5 minutes left there is nothing to join. The list says who is nearly done.
- **AC-4**: Nobody is seen without choosing it. The choice is "Just me" or the series, stands beside the course, and can be changed while the timer runs. "Just me" is what a student starts with.
- **AC-5**: Joining somebody makes the student's own timer open too. The next one stays open until the page is loaded again, then their own choice is back.
- **AC-6**: Only the same series sees and joins a timer, checked on the server. After a re-add it is the series the student studies with.
- **AC-7**: Pausing, resetting and finishing only touch the student's own timer. Whoever pauses leaves the list until they go on.
- **AC-8**: While a timer runs, the page says who ends together with it. Phones show their pictures in the dial, and a press opens the list.
- **AC-9**: Invite shares a link to the timer page through the phone, or copies it.

Fast

- **AC-10**: The app runs in the same region as its database.
- **AC-11**: No signal that is sent by itself makes a press wait.
- **AC-12**: Pointing at a link in the menu starts loading its page.
- **AC-13**: A visit never waits for Clerk when the account was looked up in the last hour. A change there counts from the next visit on.

## Decision

- **The same end is what makes people a group.** There are no rooms to open, name, leave or clean up, and nobody is in charge of somebody else's timer. One column, `focus_sessions.open`, is all that is kept.
- **Asking every 20 seconds, no live connection.** Vercel has none on the free plan, and the countdown runs in the browser anyway. Only somebody arriving or leaving can be late.
- **Private to begin with.** Live activity says more about a person than the weekly table does. The list still shows others, so a student sees what the choice is for.
- **Singapore for both.** The database is there and cannot be moved without a copy. It is also the closest region to Bangladesh that holds both. The free plan of Vercel allows one region.

## Data

| Table            | Change                                 | Rules                                                                                                                                                                   |
| ---------------- | -------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `focus_sessions` | `open`, no unless the student chose it | `minutes` may be anything from 5 to 50, because a joined one is shorter                                                                                                 |
| `focus_sessions` | `extra`, 0 unless the student chose it | Minutes to go on after the time is up. `minutes` and `ends_at` include them while it runs, so it ends without anybody. The end that others see and join is without them |

## Actions

| Action                                      | Who            | Main errors                                            |
| ------------------------------------------- | -------------- | ------------------------------------------------------ |
| `changeTimer` with `start`, `join`, `share` | The student    | Over or no longer open: nothing starts, and it says so |
| `GET /api/focus`                            | As in **AC-6** | Signed out                                             |
| `POST /api/presence`                        | Any student    | Signed out                                             |

## Measured

The same clicks in the same browser, with the distance between the app and its database copied: 220 ms for Washington to Singapore, 2 ms inside one city. The way from the student to the app comes on top.

| What                               | Before   | After  |
| ---------------------------------- | -------- | ------ |
| Open the timer from the menu       | 911 ms   | 171 ms |
| Start, until its buttons work      | 1,953 ms | 228 ms |
| A whole page, the middle one of 13 | 1,185 ms | 46 ms  |

## Build plan

1. **Done.** Region, presence as a route, warm links and Clerk. Satisfies **AC-10** to **AC-13**
2. **Done.** The column, joining and the list. Satisfies **AC-1** to **AC-9**

## Consequences

- The migration has to run before the code goes live, or the timer page fails.
- A student who watches the timer page for an hour makes 180 small requests. The free plan of Vercel has a million a month.
- The app and the database have to move together, if they ever do.
