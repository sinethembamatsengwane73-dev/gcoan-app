# GCOAN app (PWA)

The app for Grace Centre Church of All Nations, with Prophet Agape Eternity as its face.
It is plain HTML, CSS and JavaScript with no build step, so it runs from any web host.

## What's inside

| Screen | What it does |
|---|---|
| **Home** | Prophet Agape hero, Watch Live, word for today, 2026 Jubilee theme, sermon rails, this week's programme, news, prayer line |
| **Live TV** | Agape TV live player (YouTube channel `UC1P2bjMz9JFM0oGB8Iyh9nA`), Facebook Live link, programme guide, reminders |
| **Sermons** | 30 Agape TV videos in categories (Sermons, Miracles, Prophecy, Fire on the Altar, Testimonies, Outreach, Highlights), search, ★ My List |
| **Prayer** | Tap-to-call prayer lines, WhatsApp, prayer request form (sends to WhatsApp +268 7612 9390, optionally your backend) |
| **More** | Our Church and the Prophet, Branches, Give, Testimony form, News, Profile, Notifications, Install, Share |

It installs to the home screen, opens full screen, works offline (except video) and has push-ready notification handling in `sw.js`.

## Try it on your Windows PC

1. Unzip `gcoan-pwa.zip`.
2. In VS Code open the folder, then in the terminal run: `npx serve .`
3. Open the address it prints (usually http://localhost:3000).
   (Opening `index.html` by double-clicking will NOT work, because a PWA needs a web server.)

## Put it online (free)

Any static host works. The quickest options:
- **Netlify Drop**: go to app.netlify.com/drop and drag the folder in.
- **GitHub Pages**: push the folder to a repo, then Settings → Pages → Deploy from branch.
- **Railway / Vercel**: deploy the folder as a static site.

It must be on **https** for install and notifications to work.

## Things to fill in (edit `js/data.js` only)

I could not find these publicly, so the app hides them until you add them:
- **Service times** in `schedule` (they show "Time to be announced" until filled). Once times are in, the LIVE badge and reminders work automatically.
- **Giving details** in `giving` (MoMo number, bank). Until then, Give sends people to WhatsApp.
- **HQ address, email and map link** in `contact`, and the HQ town in `branches`. Add any other branches.
- **An official portrait** of the Prophet: save it as `assets/prophet.jpg` (portrait, at least 900px tall). Until then a sermon frame is used.
- Optional **YouTube API key** in `youtube.apiKey`: then the app detects when Agape TV is live and pulls the newest uploads automatically.
- Optional **`apiBase`**: your Railway backend URL. Prayer requests and testimonies are then also POSTed to `/api/prayers` and `/api/testimonies`.

After changing files, bump `VERSION` in `sw.js` (for example `gcoan-v1.0.1`) so installed phones pick up the update.

## Colours

Bright palette: warm white background, red `#E3141B`, purple `#8E24AA`, orange `#FF8A00`, pink `#FF3D7F`, teal `#00B8A9` and sunshine yellow `#FFC83D`. See the "BRIGHT THEME" block at the end of `css/styles.css`.
Change them at the top of `css/styles.css`.

## Google Play later

Once it's online over https, use **PWABuilder** (pwabuilder.com) with your URL to generate the Android package for the Play Store.

## Hosting

The app is hosted on Railway (project `gcoan-app`, service `gcoan-web`) at
https://gcoan-web-production.up.railway.app and redeploys automatically on every push to `main`.
