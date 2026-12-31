# Auth (RUET student sign-in)

## Overview

The sign-in page offers Clerk Google sign-in and a separate approved roll account for students. Google is the only enabled OAuth provider. `/dashboard` is protected in server components, so unauthenticated visitors are redirected to `/sign-in`.

## Key files

| File                                                     | Owns                                                               |
| -------------------------------------------------------- | ------------------------------------------------------------------ |
| `app/(auth)/sign-in/[[...sign-in]]/page.tsx`             | Roll and Google form with Clerk fallback for nested sign-in routes |
| `app/(auth)/sign-in/[[...sign-in]]/rejected-session.tsx` | Client-side sign-out for signed-in but disallowed accounts         |
| `lib/student-session.ts`                                 | Student email regex, `getStudentSession()`, `requireStudent()`     |
| `lib/way-back.ts`                                        | The page to open after signing in, and which addresses are safe    |
| `lib/signed-out.ts`                                      | What saving says when the session has ended                        |
| `proxy.ts`                                               | `clerkMiddleware()` only; no route logic                           |
| `next.config.ts`                                         | 307 redirects `/auth/*` and `/sign-up/*` → `/sign-in/*`            |

## Conventions

- Google starts with Clerk SSO and returns through `/sso-callback`. `/auth` and `/sign-up` are redirects, never pages.
- For Clerk, the email gate is a verified primary email matching `/^\d{2}08\d{3}@student\.ruet\.ac\.bd$/i` (for example `2208001@student.ruet.ac.bd`).
- Enforce the gate in server components: `requireStudent()` sends unauthenticated and disallowed users to `redirectToSignIn()`.
- A link survives signing in. Clerk's `redirectToSignIn()` puts the address in `redirect_url`, and the roll form, the Google button, `/sso-callback`, `/sign-in/*` and the sign-out of a wrong Google account pass it on. Anyone can write that parameter, so read it only through `wayBack()`. It keeps nothing but a path below `/dashboard`, and `rollLogin()` checks it again on the server.
- A session can end while a form is open. Saving then answers with `SIGNED_OUT`, and what was typed stays on the page. `runAction()` does this by itself. Elsewhere use `noAccessReason()` from `lib/schedule/access.ts`, and `SignInAgain` for the link that opens the sign-in page in another tab.
- Keep `proxy.ts` as a bare `clerkMiddleware()`; leave its matcher intact.
- Mirror sign-in/up URL and fallback settings in both `.env.local` and `.env.example`.

## Gotchas

- Clerk Dashboard restrictions are the only place an allowlist (`*@student.ruet.ac.bd`) or the "challenge suspicious sign-ups" Turnstile toggle can be set. They are not in code, so a disallowed account can still be created and is then signed out.
- Only `oauth_google` is enabled; email/password, username, and phone strategies are off.
- `getStudentSession()` is wrapped in React `cache()`. Call it instead of `auth()` so one request resolves the session once.
- Signed-in users with a disallowed email still hit the root header; it redirects them to `/sign-in`.

_Drafted by /audit from the repo, worth a quick human pass. Edit freely: once a line stops matching this draft, later runs treat it as curated and will flag rather than overwrite it._

## Roll access

- The roll form uses server actions in `lib/roll-actions.ts`. Only a verified Clerk administrator or assigned representative may review a request at `/dashboard/admin/roll-access`. Verify the student ID and the code supplied by the student.
- The opaque roll cookie identifies a revocable, student-only account. Keep the separate account ID for private marks. Never derive a Clerk user, email, or editor permissions from the roll alone.
- `lookupRoll()` is a public lookup that runs when a roll is entered. It returns how that student signs in (`password`, `google`, `register` or `closed`), their short name (first of two, second of three or more) and their Google photo, but the photo only in a browser that signed in with that roll before. The form uses it to pick the next step, so never add a "First time?" question. Return only those fields and hide unapproved names from other browsers.
- Sign up asks for the name, the gender and a password. The gender waits in `roll_accounts.gender` and becomes a private detail of the profile when the account is approved. After that only the administrator changes it, because it decides whose photos a student sees (spec 0013).
- `lib/roll-rules.ts` decides what a reviewer may do. Revoke takes the approval and the sessions away but keeps the account, so approving again restores it. Reject only removes an account that was never used. A role goes with a rejected request, unless the roll also has a Google account, so that whoever registers the roll next does not get it. Marks belong to the roll number and stay, unless the account is deleted.
- `deleteAccount()` is for the administrator, on Users, and `deleteOwnAccount()` for a student, in the settings of their profile. Both delete the roll login and the Clerk user and erase what belongs to the roll (`lib/account-erase.ts`), in one step. It can't be undone. The account of the administrator can't be deleted. Afterwards anybody can sign up with the roll again, and a roll login needs a new approval.
- A student who can't sign in can't answer buyers. Their paid notes can't be bought until they can, and students who wait for an answer hear it in the bell (`lib/notes/buyers.ts`). Whoever bought a note keeps it. The questions before "Take away approval" and "Delete account" name the notes on sale. Notes stay with the roll when the approval is taken away, so they are on sale again when it is approved again. With a deleted account they go, and whoever paid hears it.
- `reviewRoll()` marks an answer as `stale` when somebody else has decided meanwhile. The buttons then make way for "Load the latest".
- Losing a role is told in the bell like getting one (`lib/notifications/role-news.ts`), and the menu loads the tabs again.
- On the page, revoking is called "Take away approval". Use "approval" for all of it, never "login" or "revoke".
- A student who came with Google sets or changes the password of their roll in the settings of their profile (`setOwnPassword()`). Google has checked the roll, so the account is approved at once, also when somebody else had asked for it or its approval was taken away. Every device that used the old password is signed out.
- The roll login opens the Admin pages only for the administrator, and only with a password they chose in their profile after signing in with Google. `setOwnPassword()` marks that in `approved_by` (`ownAdminApproval()` in `lib/roll-rules.ts`), and `getRollSession()` checks the mark and the roll. Anybody can ask for a login with that roll and a representative can approve it, so an approval by anyone, the administrator too, must never set the mark. Taking the approval away removes it, and the administrator then saves a password again. That password has at least 6 characters, also when it is reset in Users.
- `endedRollSession()` tells the sign-in page why a login ended: signed out by a password reset or revoke, or the account is gone.
- Names, photos and the Google check are limited per network. Past the limit the lookup still answers from our own database, so a busy campus network never locks anyone out. A Google student then sees the new account form, which keeps the Google button.
- `components/story/` draws the sign-in illustration from the landing page's characters.
