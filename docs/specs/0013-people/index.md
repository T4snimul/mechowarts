# 0013. People

**Date**: 2026-12-31
**Status**: In Progress

## Summary

The Students page shows who shares what, with filters. Students of different series can become friends, and a junior can introduce themselves to a senior with one press. The app asks for the gender, and students see only the profile pictures of their own gender.

## Requirements

- **AC-1**: Students, Teachers, Staff and Alumni have the same card, with the picture, the name and all the details in sight. Pressing it opens a panel with the name of each detail. A card on the Students page shows all a student shares with the viewer: blood group, school and college with their places, hometown, and WhatsApp and Facebook as icons.
- **AC-2**: The Students page can be filtered by series, blood group, hometown, the district of a school or college, and friends. Filters work together with the search and stay in the address.
- **AC-3**: On the card of a student of another series there is "Add friend". They can accept or decline, and the requests stand on top of the page. Either can end the friendship. Friends stay on the page even when they share nothing. Being friends does not change what anybody sees.
- **AC-4**: Who asked is not told about a decline. For them the request still waits, and asking again does not ring twice.
- **AC-5**: Sign up asks for name, gender and password. Who came with Google, or before this, is asked on their next visit.
- **AC-6**: A profile picture shows only when both genders are known and the same, and always to its owner. This holds for representatives and the administrator too. Pictures of teachers and the albums of Memories are not part of it.
- **AC-7**: A student sets their gender once. After that only the administrator changes it, in Users.
- **AC-8**: On the first visit a form asks for the gender, blood group, school, college and their places, hometown, WhatsApp, Facebook, and who can see them. "Do this later" keeps it away for a week. Who saved a profile before is asked only for the gender.
- **AC-9**: In an empty chat with a senior, a junior sees the intro with their own details, and can send it or change it first. It says "ভাই" or "আপু" by the gender of the senior, and both when that is not known. It has their roll, and a line with a missing detail is left out.
- **AC-11**: Chat lists only students of the same series and friends, also when choosing who is in a group. A conversation that has begun stays in the list. Anybody else can be written to from their card.
- **AC-10**: On the Teachers page the head of the department is under Head and under their rank.

## Decision

- **The server leaves pictures out.** `photosFor` in `lib/gender.ts` is the only rule, and `studentDirectory(viewer)` and `registeredUsers` use it. A hidden picture never reaches the browser.
- **The gender is a private detail of the profile** (`fieldKey = "gender"`), not a filter, and not on the card.
- **One row for two friends**, with who asked. The rules are in `lib/friends/rules.ts`, without a database, and `changeFriend` runs them one at a time for each pair.
- **A place follows its school or college**: whoever sees the one sees the other. Districts are saved in one spelling, so that a filter finds all of it, but any place can be typed.
- **The head is written in the Teachers page.** The list of RUET has only ranks. Change `HEAD` there when somebody else leads the department.

## Data

| Table                    | Main fields                                                        | Rules                               |
| ------------------------ | ------------------------------------------------------------------ | ----------------------------------- |
| `friendships`            | `from_roll`, `to_roll`, `state`, `withdrawn`                       | One row for a pair, in either order |
| `roll_accounts`          | `gender`                                                           | Until the account is approved       |
| `student_profile_fields` | `field_key`: also `gender`, `schoolDistrict` and `collegeDistrict` | `gender` is always private          |

**To know**: run `pnpm db:migrate` before the code goes live. Signing in with a password, Users, Students and Alumni read the new column and table.
