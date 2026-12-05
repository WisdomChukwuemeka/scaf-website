# SCAF — Save Children and Adult Foundation

Official website of the Save Children and Adult Foundation (SCAF), a non
governmental organisation committed to transforming, protecting and obtaining
justice for children and adults trafficked world wide.

Built with Next.js and Tailwind CSS. Fully public site, no sign in, no
accounts, no auth of any kind.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000 in the browser. To check the production build:

```bash
npm run build
npm run start
```

## Deploy

Pushes to `main` auto deploy on Vercel.

## Folder map

```
app/
  layout.jsx            Page shell: fonts, header, footer, sticky phone bar
  globals.css           Brand colours, fonts, animations
  page.jsx              Home page
  about/page.jsx        About SCAF
  what-is-human-trafficking/page.jsx   What trafficking is, the signs, myths
  what-we-do/page.jsx   What SCAF does, step by step
  our-work/page.jsx     Our work in the community
  volunteers/page.jsx   Volunteers, with a sign up form
  get-help/page.jsx     Get help now, emergency numbers, safety guidance
  donate/page.jsx       Donate, with an amount picker
  contact/page.jsx      Contact details and a message form
  robots.js             Search engine rules
  sitemap.js            List of every page, for search engines
  components/           Reusable pieces, one file per piece
    Header.jsx          Emergency bar, logo, main menu
    Footer.jsx          Mission, links, contact details
    HeroSlideshow.jsx   Home hero: nine photos fading slowly
    HeroTypewriter.jsx  Home hero: headline that types itself
    KnowTheSigns.jsx    Photo cards that help people spot abuse
    PageHero.jsx        Purple banner at the top of each page
    SectionHeading.jsx  Eyebrow, title and intro text for a section
    SectionNext.jsx     "Next" button to the next section
    NextPage.jsx        "Next" button to the next page
    CtaBand.jsx         Call to action band: title, text, buttons
    ProudlyNigerian.jsx Nigerian flag band
    icons.jsx           All small icons used across the site
public/
  images/               Photos used on the site
  images/hero/          The nine home hero photos, slide-1 to slide-9
  images/logo/          The SCAF logo in its four versions
  favicon.ico           Browser tab icon
```

## Naming conventions

- One file per page, named `page.jsx`, inside a folder named after the page:
  `app/donate/page.jsx` is the Donate page.
- One file per reusable piece, named after what it does: `HeroSlideshow.jsx`
  is the hero slideshow, `KnowTheSigns.jsx` is the Know the Signs section.
- Page parts are named the same way: `Header.jsx`, `Footer.jsx`.
- Lists of content are named after what they hold: `SIGNS`, `WAYS`,
  `EMERGENCY`, `AMOUNTS`, `NAV_LINKS`, `QUICK_LINKS`.
- Every file starts with a short comment saying what it is, and every
  section in a page has a short comment saying what it shows.

## Where to change things

- Words on a page: open that page file, for example `app/about/page.jsx`.
  The words are plain text near the top or inside each section.
- Menu links: `app/components/Header.jsx`, the `NAV_LINKS` list at the top.
  Keep the order: Home, What We Do, Know the Signs, Our Work, Volunteers,
  Get Help, Donate.
- Footer links: `app/components/Footer.jsx`, the `QUICK_LINKS` list.
- Photos: replace the file in `public/images/` with a new photo of the same
  name, or update the path in the page that uses it.
- Hero photos: `public/images/hero/slide-1.webp` to `slide-9.webp`.
- Brand colours: `app/globals.css`, the `@theme` block at the top.
  Deep purple is the main colour, hot pink is the accent. No gold.
- Forms (contact, volunteer, donate): each page opens the visitor's email
  app with the message filled in. There is no database and no account.

## Page order (click through flow)

Home → About → What is Human Trafficking → What We Do → Our Work →
Volunteers → Get Help → Donate → Contact → back to Home. Each page ends
with a "Next" button to the next page. To change the order, edit the
`NextPage` line at the bottom of each page file.
