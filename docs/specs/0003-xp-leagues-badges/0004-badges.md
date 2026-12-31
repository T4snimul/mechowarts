# Badges

## Summary

Fourteen badges mark real milestones. They look like the engraved plates fixed to a machine. This part covers **AC-17**.

## The fourteen

| Badge            | Earned when                                                           | Source                      |
| ---------------- | --------------------------------------------------------------------- | --------------------------- |
| First fit        | You learn your first topic                                            | `topic_xp`                  |
| Part complete    | Every topic of one theory is learned                                  | `topic_xp`, `splitSyllabus` |
| Full assembly    | Every topic of every theory in one semester is learned                | `topic_xp`, `splitSyllabus` |
| Ready early      | Every topic of a class test is learned before the day of the test     | `topic_xp`, `class_tests`   |
| Ten hours        | 10 hours of focus in total                                            | `focus_sessions`            |
| Hundred hours    | 100 hours of focus in total                                           | `focus_sessions`            |
| Ten steady weeks | Ten weeks with four focus days. They need not be in a row             | `xp_daily`                  |
| Contender        | You answer at least half of the questions of a championship           | `championship_entries`      |
| Full marks       | You get a mark for every question of a championship                   | `championship_entries`      |
| Champion         | You take first place in a championship with 5 or more players         | `championship_entries`      |
| Titanium         | You reach the Titanium league                                         | `league_weeks`              |
| Inspector        | You check 25 questions                                                | `questions.checked_by`      |
| Supporter        | A donation of yours arrived, or you are the administrator (spec 0011) | `donations`                 |
| Lifesaver        | Somebody on the Wall said that you gave them blood (spec 0015)        | `blood_donors`              |

A championship counts once it is marked.

None depends on a class mark or attendance, and none is for a streak that breaks. Focus hours count in full, without the daily limit on XP.

## Data

`student_badges`: `roll`, `badge` (a name from the list in code), `earned_at`. The key is roll and badge. Rows are never deleted, except Supporter when the administrator takes back the only donation it was given for.

## How they are given

`awardBadges(roll)` checks the badges a student does not have, and adds any they have now earned. It ignores ones that exist, so it can run at any time. It runs when Profile opens, after a topic is learned, and after a championship or league week settles.

`loadBadges(roll)` returns the list with dates. Only the student themselves can call it.

`shownBadges(rows, viewer)` returns what others may see on Students. Whoever sees a student's profile sees their badges, from the start. Some badges say how far private topics are, so the student can choose another audience, or nobody, beside the list on Profile. The choice is the row `badges` in `student_profile_fields`, like the one of every detail. Without that row the row `profile` decides, so a private profile keeps its badges private. Supporter shows by itself with a profile that is shared, but never for whoever asked not to show that they donated.

## Screen

A grid on Profile. An earned badge is solid brass with its name and date. One still to earn is a dashed outline with its name and what to do. The heading counts them, such as "5 of 12 badges". The bell tells the student about a new badge once.

## Tests

- Each badge has one test just before its condition and one just after, verifies **AC-17**
- Unticking a topic after Part complete keeps the badge, verifies **AC-17**
- Learning the last topic on the day of the test does not give Ready early, verifies **AC-17**
- A test or course with no topics gives no badge, verifies **AC-17**
- Running the check twice at once adds one row, verifies **AC-17**
- Another student sees badges with a profile shared with them, unless the owner chose otherwise, and Supporter, verifies **AC-17**
