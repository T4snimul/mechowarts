# 0011. Donations

**Date**: 2026-12-29
**Status**: In Progress

## Summary

A page shows what the app runs on, how full each free limit is, and what the next step costs. Students give money with bKash, and those who gave decide which upgrade comes first.

## Requirements

- **AC-1**: Every signed in student sees the four services, what each does, how much of each free limit is used, and what happens at the limit. The numbers come from the services themselves and are at most half an hour old.
- **AC-2**: Each upgrade says what it costs in taka and what it gives. The page also says what all of them cost together.
- **AC-3**: A service that is not connected or does not answer says so. The rest of the page works.
- **AC-4**: A student sends money to the number on the page, then writes the amount and the transaction ID. They can stay unnamed, and can take a donation back while it is being checked.
- **AC-5**: When the bKash message has the same transaction ID and the same amount, the donation is verified by itself, whichever of the two came first. This is auto verification, and it is on at first.
- **AC-6**: Everything else waits for the administrator, on the same page. They see what bKash said, if it said anything. When they accept another amount, the one from bKash counts.
- **AC-7**: A transaction ID counts once. A refused one can be sent again.
- **AC-8**: The bell and a push tell the student how it ended. The administrator's bell says when a donation has waited for five minutes, or at once while auto verification is off.
- **AC-9**: Each student with a verified donation has one vote, however much they gave, and can move it. The upgrade with the most votes is the next goal at the top of the page.
- **AC-10**: The administrator writes down what was paid. It leaves the vote, is taken from what is left, and everybody sees it.
- **AC-11**: Names of donors are shown without amounts.
- **AC-12**: Only messages with the secret count, only from the sender bKash, and only about money that arrived. What a sender writes as a reference can't change the amount or the transaction ID.
- **AC-13**: A setup guide for the administrator covers the number, the secret, the phone, a test and the keys for the live numbers.
- **AC-14**: The page says how much was donated in all, and how much of it is spent.
- **AC-15**: A pop up on Today asks for a donation now and then: on each device after three days of use, then every two weeks. It stays away when donations are not open, when the next upgrade is paid for, from whoever gave in the last 60 days, during a focus session, and on a day a page guide opened.
- **AC-16**: Whoever gave gets the Supporter badge. It shows on People with a profile they share, unless they asked not to show that they donated.
- **AC-17**: Whoever gave can choose the colours of the app on Profile, for each device. Every set keeps the contrast of the usual one, in light and dark.
- **AC-18**: The page lists these perks and says that more are coming.
- **AC-19**: The administrator has every perk without a donation: the vote, the badge and the colours, and any that comes later. Ask `hasPerks` in `lib/donations/donors.ts`. They are not counted among the donors or thanked for money.
- **AC-20**: The administrator can turn auto verification off on the same page. Then every donation waits for them, and the student reads "Waiting for approval". bKash messages are still kept, so the administrator sees whether the amount is the same. Turned on again, it is only for what comes after: donations that wait already stay with the administrator.

## Decision

- **A phone forwards the messages**, as at Itqan. bKash only opens its payment service to registered businesses. Without the phone everything still works, by hand.
- **The message is never stored.** It has the balance of the account in it. Only the transaction ID, the amount, the last four digits of the number and the time are kept, and for 90 days when nobody wrote the donation down.
- **The number is a setting, not in the code.** The repository is public.
- **One vote for each donor, not for each taka.** Everyone in a class can take part.
- **Vercel has no official address for usage.** The app asks the one that the `vercel usage` command uses. If it changes, the page says that the numbers can't be read.
- **The token for Vercel can change projects too.** Vercel has none that only reads. It stays on the server, like the key of the database.

## Data

| Table               | Holds                                                                                         | Rules                                                                                |
| ------------------- | --------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| `donations`         | who gave, how much, the transaction ID and how it ended                                       | A transaction ID is there once, unless it was refused                                |
| `bkash_messages`    | the payments bKash told us about                                                              | One row for each transaction ID                                                      |
| `donation_votes`    | the upgrade a donor wants first                                                               | One row for each student. Counts with a verified donation, and for the administrator |
| `donation_costs`    | what the donations paid for                                                                   | More than nothing                                                                    |
| `donation_settings` | the number, a hash of the secret, when the phone last called, whether auto verification is on | One row                                                                              |

The services, upgrades and prices are in `lib/donations/upgrades.ts`. Look at them again when a price changes, and change the date there.
