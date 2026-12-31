# 0015. Family and the Wall

**Date**: 2026-12-31
**Status**: In Progress

## Summary

The place People is now called Family, and opens with the Wall. Students post words and photos there. A special post asks for blood: everybody with that blood group is told, donors apply, and the author accepts them. Photos take storage, which everybody has a little of for free and can buy more of.

## Requirements

- **AC-1**: The menu says Family. Its first page is the Wall, and `/dashboard/family` leads there. Students, Teachers, Staff, Alumni, Memories and Donate keep their addresses.
- **AC-2**: A student posts up to 2,000 letters, up to 10 photos, or both. Every signed in student sees it. The Wall can show everything, only blood requests, or only their own posts.
- **AC-3**: Who wrote a post can delete it, and so can the administrator while admin editing is on. Then its author is told. Its photos go too.
- **AC-4**: Photos on the Wall count towards the storage of whoever posted them, 25 MB until the administrator changes it. A photo that does not fit is refused, with the way to more storage.
- **AC-5**: A student buys more storage with bKash, 500 MB for 100 taka until the administrator changes it. They pay once, keep it, and can buy it again. It is verified like a payment for a course, and is no donation.
- **AC-6**: A blood request has a blood group, 1 to 10 donors, and where and when. It is written in the same box as any other post, and can have photos too. As soon as it is posted, everybody else with that blood group on their profile gets it in the bell and as a push, also those who keep the group to themselves. The author is not told who they are.
- **AC-7**: Only somebody with the same blood group can apply. They confirm that their phone number is sent. Then the author gets it at once as a chat message from them.
- **AC-8**: The author accepts donors. Once as many are accepted as they asked for, nobody can apply or be accepted any more.
- **AC-9**: Both can cancel until the author marks the donation as completed, and the other one is told. Then there is room for another donor. A donor who cancelled can apply again. One whom the author cancelled can't.
- **AC-10**: A completed donation gives the donor 500 XP and the Lifesaver badge. XP comes at most once in 90 days. It does not count in a league.
- **AC-11**: Only the author sees who applied. Everybody else sees how many donors are found.
- **AC-12**: When a request or an account is deleted, whoever counted on it is told. XP and badges of donations that happened stay.
- **AC-13**: One student has at most 3 requests that are not completed.

## Decision

- **Photos on the Wall are for all genders.** The rule of [People](../0013-people/index.md) is about profile pictures, which somebody has without choosing who sees them. A post is a choice, and the form says who sees it.
- **The number is not stored.** It is only in the chat message, which the two of them can see.
- **Each donor is completed on their own.** Of three donors two may come, and only those get XP.
- **XP once in 90 days**, so nobody has a reason to give blood too soon, or to make donations up with a friend. A donation in between still counts for the request.
- **1 GB for all free photos together.** Albums, notes and submissions may use 9 GB of the 10 GB that Cloudflare gives for free. Whoever paid always gets their room.
- **Photos are sent before the post**, one by one, because Vercel takes 4.5 MB at a time. One whose post never came is deleted an hour later, with the next photo of that student.

## Data

| Table              | Holds                                                | Rules                                                              |
| ------------------ | ---------------------------------------------------- | ------------------------------------------------------------------ |
| `wall_posts`       | who, the words, and for blood the group and how many |                                                                    |
| `wall_photos`      | whose storage it takes, the post, size and blur      | The pictures are the files `wall/<id>/small` and `/large`          |
| `blood_donors`     | who offered blood for which post, how it stands, XP  | Once for each post. A completed one stays when the post is deleted |
| `storage_settings` | free MB, MB sold at a time and their price           | One row                                                            |
| `donations`        | `storage_mb`, the storage a payment is for           | Only one of course, semester and storage                           |

An offer is `waiting`, `accepted`, `declined` by the author, or `done`. When the donor cancels, the row is deleted.

## Where it is

| Part                      | File                                                        |
| ------------------------- | ----------------------------------------------------------- |
| Rules and limits          | `lib/wall/rules.ts`                                         |
| Posting, blood            | `lib/wall/actions.ts`, `lib/wall/blood.ts`                  |
| What the page shows       | `lib/wall/data.ts`                                          |
| Storage and buying it     | `lib/wall/storage.ts`, `lib/wall/storage-actions.ts`        |
| Photos                    | `app/api/wall`                                              |
| The pages                 | `app/dashboard/family/wall`, `app/dashboard/family/storage` |
| Prices, for administrator | `app/dashboard/course-access/manage`                        |

**To know**: run `pnpm db:migrate` before the code goes live. Donations, Profile and leagues read the new column and view.
