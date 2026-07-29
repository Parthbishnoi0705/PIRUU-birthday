# Happy Birthday, Priyanshi

A premium, mobile-first romantic birthday website built with plain HTML, CSS, and JavaScript.

## Features

- Animated loading screen
- Netflix-style Piruu profile verification and login intro
- Apple-inspired dark, minimal, glassmorphism design
- Typewriter welcome message
- Floating hearts and particle background
- Love letter section
- Full personal "Our Journey" letter
- "Things I Love About You" cards
- Four-year relationship timeline
- Local 26-photo gallery
- "Our Dreams" section with beach sunsets, travel, and a BTS concert
- Interactive memories
- Fireworks surprise ending
- Fully responsive layout

## Files

- `index.html` - Page sections and editable content
- `styles.css` - Visual design, responsive layout, and animations
- `app.js` - Typewriter, particles, hearts, memory interactions, and fireworks

## Customize It

### Replace Gallery Photos

The gallery uses local files in the `images` folder:

```html
<img src="images/photo-01.jpeg" alt="A sweet school memory together" />
```

To replace a photo, either overwrite the matching file in `images`, or update the `src` in `index.html`:

```html
<img src="images/new-photo.jpeg" alt="Priyanshi and me smiling together" />
```

Keep the `images` folder next to `index.html` when deploying.

### Edit Text

Most personal text lives directly in `index.html`. The typewriter message is in `app.js`:

```js
const welcomeText = "Welcome to a tiny universe made just for you...";
```

## Run Locally

Open `index.html` directly in a browser. No build step is required.

## Deploy On GitHub Pages

1. Create a new GitHub repository.
2. Upload `index.html`, `styles.css`, `app.js`, and any image folder you add.
3. Go to repository `Settings` > `Pages`.
4. Under `Build and deployment`, choose `Deploy from a branch`.
5. Select the `main` branch and `/root` folder.
6. Save. GitHub will publish the website and show the live link.

## Deploy On Netlify

1. Go to Netlify and choose `Add new site`.
2. Drag this project folder into the deploy area, or connect your GitHub repository.
3. Leave build settings empty because this is a static site.
4. Publish the site.

## Notes

The website is fully static. Keep `index.html`, `styles.css`, `app.js`, and the `images` folder together when sharing or deploying.
