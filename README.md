# DSA Preparation Tracker Frontend

React Native / Expo frontend built from the provided PRD and DSA question PDF.

## What Was Built

- Dashboard-style DSA preparation home screen.
- Header navigation for Roadmap, Questions, AI Mentor, and Dashboard.
- Hero summary based on the PRD objective.
- Global completion card.
- Topic-wise roadmap cards.
- Expandable question tables using the provided DSA question sheet.
- Difficulty badges for Easy, Medium, and Hard questions.
- Search across problem name, platform, topic, company, and difficulty.
- Practice goals, daily motivation, random problem action, and AI assistant card.
- Revision sheet chips based on the revision topics in the DSA PDF.
- Responsive layout for desktop and mobile widths.

## Project Structure

```txt
dsa-prep-frontend/
  App.js
  app.json
  babel.config.js
  package.json
  src/
    components/
      Header.js
      Hero.js
      RevisionCloud.js
      RoadmapCard.js
      Sidebar.js
    data/
      dsaData.js
    theme.js
```

## Senior Developer Build Steps

1. Read the PRD first.
   - Identify the product: DSA Preparation Tracker.
   - Extract core modules: roadmap, question bank, progress dashboard, planner, notes, bookmarks, contests, AI assistant, mock interview.
   - Decide what belongs in frontend phase one: visual dashboard, data display, search, cards, and navigation.

2. Read the DSA problems PDF.
   - Extract the topic categories, revision sheets, difficulty levels, platforms, and company tags.
   - Use representative Easy, Medium, and Hard questions in the frontend data file.
   - Keep the data isolated in `src/data/dsaData.js` so the backend/API can replace it later.

3. Use the screenshot only as a visual reference.
   - Keep the same clean dashboard direction: white cards, soft blue background, strong blue brand color, compact navigation, progress widgets, and right sidebar cards.
   - Do not copy the screenshot exactly.
   - Adapt it to your DSA product requirements.

4. Split components cleanly.
   - `App.js` handles page orchestration, search state, responsive layout, and shared styles.
   - `Header.js` handles top navigation.
   - `Hero.js` handles title and global completion.
   - `RoadmapCard.js` handles topic cards and question rows.
   - `Sidebar.js` handles motivation, goals, and AI helper panel.
   - `RevisionCloud.js` handles revision topics.

5. Add responsive behavior.
   - Use `useWindowDimensions`.
   - Switch from two-column dashboard to stacked mobile layout below 920px.
   - Hide table headers on compact screens and let question rows stack.

6. Keep this as frontend-only for now.
   - No backend calls yet.
   - No authentication yet.
   - No OpenAI API call yet.
   - Data is local and easy to replace with API responses later.

## How To Run

```bash
cd outputs/dsa-prep-frontend
npm install
npm run web
```

For mobile preview:

```bash
npm start
```

Then scan the Expo QR code from your phone.

## Next Frontend Steps

- Add real screens for Roadmap, Question Bank, Revision Notes, Contest Tracker, and AI Mentor.
- Add React Navigation once there are multiple screens.
- Add persistence for completed questions.
- Connect the question bank to your backend API.
- Replace local data with MongoDB-backed responses.
