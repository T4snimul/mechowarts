# 0014. Course access

**Date**: 2026-12-31
**Status**: In Progress

## Summary

The lessons and the question bank are open to series 24. Every other series gets a sample of each course and can buy the rest, once and for good, by course or by semester. The administrator sets every price, discount and sample size.

## Requirements

- **AC-1**: Series 24, the administrator and those who may read everything have all lessons and questions of all courses.
- **AC-2**: Everybody else has a sample. Until the administrator changes it, that is the first 5 lessons of a theory course, the first 2 of a lab with 1.5 credits or more and 1 of a smaller one, and 10 questions of each course. The sample is the same in lists, searches, challenges, direct links and solutions.
- **AC-3**: A locked lesson shows a lock and leads to the page where the course is bought. Its recording can't be opened by its address either.
- **AC-4**: A course costs 100 taka for each credit until the administrator sets another price, from 1 to 100,000 taka.
- **AC-5**: The administrator adds and removes discount codes, each for one course, from 1 to 99 percent. A code can be used by many students.
- **AC-6**: A student sends the amount with bKash and writes down the transaction ID. It is verified like a donation: by itself when the bKash message has the same amount, or by the administrator. Then the course is open and the bell says so.
- **AC-7**: When the price changed in the meantime, the student sees the new one before anything is saved.
- **AC-8**: A course that has nothing beyond its sample can't be bought.
- **AC-10**: A student can buy all courses of a semester at once, for 20 percent less until the administrator sets another discount, for all semesters or for one. Courses they have are left out of the price, and at least two must be left. Discount codes don't count here. It opens every course of the semester, also those that get lessons later.
- **AC-11**: While a payment for a course waits, its semester can't be bought, and the other way round, so nobody pays twice.
- **AC-12**: The administrator has one page for all of it: payments to check, every payment with a search, auto verification, the bKash number, prices, discounts, codes and the sample.
- **AC-9**: Payments for courses don't count as donations: no vote, no badge, no colours, not in the total.

## Decision

- **One ledger.** A payment is a row in `donations` with a `course`, a `semester` or `storage_mb`, so a transaction ID can't pay for two things.
- **The server decides.** `visibleQuestion` filters in the database and `canStudy` stands before each lesson, its steps and its voice. The browser only shows the lock.
- **The repository is public.** The words of the lessons and their recordings can be read there. Access protects the website, not the source. Only a private repository would change that.

## Where it is

| Part                  | File                                                                                      |
| --------------------- | ----------------------------------------------------------------------------------------- |
| Rules, sample         | `lib/course-access/rules.ts`                                                              |
| Who has a course      | `lib/course-access/data.ts`, `lib/course-access/lesson.ts`                                |
| Buying, prices        | `lib/course-access/actions.ts`                                                            |
| The page              | `app/dashboard/course-access`                                                             |
| For the administrator | `app/dashboard/course-access/manage`, `lib/course-access/payments.ts`                     |
| Voice                 | `app/api/lessons/[file]`                                                                  |
| Tables                | `course_settings`, `semester_discounts`, `course_prices`, `course_discounts`, `donations` |
