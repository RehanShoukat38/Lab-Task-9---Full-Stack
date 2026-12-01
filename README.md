# lab11-profiles

CS-301L Lab 11: React Basics, JSX, Components, Props and Styling (Air University Islamabad).

Name: ____________  Reg. No: ____________  Section: ____

## How to run

```bash
npm install
npm run dev        # development server
npm run build      # production build into dist/
npm run preview    # serve the production build
```

## Component tree

```
App
├── Header
├── AboutMe
├── ProfileList
│   └── ProfileCard (one per developer, key = id)
│       ├── SkillList
│       │   └── SkillBadge (one per skill)
│       └── children (e.g. "Mentor of the month")
└── Footer
```

## Reflection answers

1. **What is JSX and why can the browser not run it?**
   JSX is a syntax extension that lets us write HTML-like markup inside JavaScript. Browsers only understand plain JavaScript, so a build tool (Vite with Babel/esbuild) converts JSX into normal function calls such as `jsx("h1", {...})` before the browser runs it.

2. **Why a capital letter, and why only one root element?**
   React treats lowercase names like `div` as HTML tags and capitalised names like `Header` as components, so the capital letter tells it which is which. A function can return only one value, and JSX becomes one function call, so there must be a single root. A Fragment `<>...</>` gives that root without adding an extra DOM element.

3. **Prop vs normal variable; why never change props?**
   A prop is a value passed from a parent to a child and is how a component receives data. A normal variable lives only inside one function. Props are read-only so data flows one way (parent to child); if a child changed them, the parent and child would disagree and the app would become unpredictable. Components must behave as pure functions of their props.

4. **Why a key, and why is the index a poor key?**
   The key lets React identify each item between renders so it can update, add, move or remove only the right elements. If the index is used and items are reordered, inserted or deleted, the index points to different items, which can cause wrong updates and lost data. A stable unique id (like `id`) avoids this.

5. **CSS Module vs inline style?**
   Use a CSS Module for normal component styling because it is scoped, supports `:hover`, `:disabled`, media queries and is reusable. Use an inline style only for values that are computed at runtime from props or data, such as the level bar width `${level}%` or a badge colour passed as a prop.
