# 0007. Alumni and Memories

**Date**: 2026-12-28
**Status**: In Progress

## Summary

Two new tabs in People. **Alumni** shows the graduates of the department, first of all on a map of where they work. The administrator marks a series when it graduates. **Memories** has an album for each series, which only that series can see. Its students add photos, and the page is made to be watched.

## Requirements

- **AC-1**: The administrator marks a series as graduated, and can undo it. Its students then leave the Students tab and are on the Alumni tab. A student who studies with another series after a re-add goes with that series.
- **AC-2**: The Alumni tab opens with a map of the world. Each workplace is a pin with a picture, a city and a count. A line leads to it from RUET. Pins that would cover each other are one pin, and pressing it comes closer.
- **AC-3**: A list beside the map has the same people. Pressing a pin leaves only who is there. The list alone is enough for somebody who can't see or use the map.
- **AC-4**: A search by name, company, job or city changes the pins and the list. The series can be chosen too.
- **AC-5**: A graduate adds, changes and takes away their own workplace: a company or university, a job if they like, and a city from a list. The form says who can see it.
- **AC-6**: The administrator can do the same for any graduate, also for one without an account, with a roll number and a name.
- **AC-7**: A second view shows graduates by series. Somebody who shares neither a workplace nor a profile is not shown.
- **AC-8**: Only the students of a series can look at its album and add photos to it, also after they graduate. A student who studies with another series after a re-add has the album of that series. The administrator sees only their own too, until they turn on admin editing in My profile. Then every album opens, to take away what should not be there.
- **AC-9**: Up to 40 photos can be chosen at a time, each with a caption if they like and a day. The day is read from the photo.
- **AC-10**: A photo is made smaller in the browser. The server makes its own pictures of it and drops everything hidden in it, such as the place. The storage is closed to everyone. Only the album page gives links to its photos, after it has checked who is asking. A link opens one photo for whoever has it, and stops working within two days.
- **AC-11**: Who added a photo, the class representative of the series and the administrator can change its caption and day, or delete it.
- **AC-12**: One series may use 500 MB and all albums together 5 GB, about 1,400 and 14,000 photos.
- **AC-13**: An album opens with a cover that slowly moves through some of its photos, then shows all of them by year, in rows of one height. A photo opens on the whole screen. Watch plays the album from the first day to the last.
- **AC-14**: Everything works by keyboard, at 320px wide, in dark mode and with reduced motion, and both tabs have guides. Both are closed to guests.

## Decision

- **A map of our own.** The shapes are one file of 230 KB that is drawn in the browser. A map service would need a key, could cost money, and would learn who looks at our graduates.
- **Cities, not addresses.** A city is enough to say where somebody works, and nobody's address is kept. The list is made from GeoNames, with the small towns where our engineers work, such as Rooppur and Matarbari. The server finds the place again itself, so nobody can send a made up one.
- **Adding a workplace is the choice to be seen.** It needs no second setting. The rest of a profile keeps its own.
- **A mark on the series, not on each student.** It is one press a year, and the series after a re-add is known already.
- **Photos in Cloudflare R2**, in one private bucket with the pages of paid notes and the pictures of questions. The administrator chose it. It takes nothing for sending photos out, while the free plans of Neon and Vercel stop the whole app after 5 GB and 10 GB in a month. 10 GB of storage is free, and the limits here and in [Notes](../0005-notes/index.md) stay below that together.
- **Links instead of sending each photo through the app.** The page has already checked the series, so the browser can load the photos from Cloudflare itself. A link is the same all day, so a device loads a photo once a day at most. Whoever passes a link on could pass the photo on as well.
- **The class photos** of 21 to 24 Series each open the album of their series. They are in the same bucket, as `class-21` to `class-24`, and follow **AC-8** like every other photo.

## Data

| Table        | Main fields                                                                            | Rules                                                         |
| ------------ | -------------------------------------------------------------------------------------- | ------------------------------------------------------------- |
| `series`     | `graduated`                                                                            | No, until the administrator marks it                          |
| `workplaces` | `roll`, `name`, `company`, `job`, `city`, `country`, `lat`, `lng`, `saved_by`          | One for each roll                                             |
| `memories`   | `id`, `series_code`, `roll`, `caption`, `taken_on`, `width`, `height`, `blur`, `bytes` | The pictures are the files `memories/<id>/small` and `/large` |

`public/map/world.json` and `data/places.json` are made by `scripts/map/build.mjs`. Its first lines say where the sources are. The shapes are from Natural Earth (public domain). The cities are from GeoNames (CC BY 4.0), which the map names.

## Actions

| Action                         | Who                         | Main errors                               |
| ------------------------------ | --------------------------- | ----------------------------------------- |
| `setGraduated`                 | Administrator               |                                           |
| `saveWorkplace`                | The graduate, administrator | Not graduated yet, a city not in the list |
| `removeWorkplace`              | The graduate, administrator |                                           |
| `GET /api/places`              | Anyone                      |                                           |
| `POST /api/memories`           | As in **AC-8**              | Another series, not a photo, album full   |
| `changeMemory`, `deleteMemory` | As in **AC-11**             | Not theirs                                |

## Build plan

1. **Done.** Graduated series, workplaces, the map and the list. Satisfies **AC-1** to **AC-7**
2. **Done.** Albums, adding photos, the cover and the slide show. Satisfies **AC-8** to **AC-13**
3. **Done.** Guides, hints and tests. Satisfies **AC-14**

## Follow-up

- Tell a series in the bell when it is marked, so that its graduates add their workplace.
