# Reiley Road Trip

A static, Netlify-ready relocation planner for the July 21–23, 2026 drive from Broomfield, Colorado to Mount Pleasant, South Carolina with two vehicles and three dogs.

## What is included

- Recommended Kansas City → Nashville route with Kimpton Aertson as Night 2
- Georgetown/Lexington alternate route
- Live Open-Meteo forecasts and National Weather Service alerts
- Hotel policy comparison and call-confirmation notes saved in local storage
- Dog travel guidance, checklists, and editable budget
- Print / Save PDF support
- No framework and no build step

## Preview locally

```bash
python3 -m http.server 8080
```

Open `http://localhost:8080`.

## Push to GitHub

Create an empty GitHub repository, then run from this folder:

```bash
git init
git add .
git commit -m "Initial Reiley road-trip planner"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
git push -u origin main
```

## Deploy to Netlify

1. In Netlify, choose **Add new site → Import an existing project**.
2. Select GitHub and choose the repository.
3. Build command: leave blank.
4. Publish directory: `.`

Netlify will deploy the site directly.

## Customize

- Route and day cards: `app.js`, inside the `routes` object
- Hotel details and page copy: `index.html`
- Colors and layout: `styles.css`
- Default budget inputs: `budgetDefaults` in `app.js`

## Important

Hotel policies, rates, weather, and road conditions change. Confirm all three dogs directly with each property and place the confirmation in the reservation notes.
