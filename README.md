# Siddhi Khatri — portfolio

This is a single-page static site. It doesn’t need a database, server, or paid plan.

## Edit your details

- Open `src/portfolio.ts` to update your bio, skills, projects, experience, education, certifications, and contact information.
- Put the PDF in `public/`, then set `contact.resume` to its filename (for example, `siddhi-khatri-resume.pdf`). Check the PDF for personal information before publishing it.
- Fill in `contact.email`, `contact.phone` (with country code), and `contact.github` (full URL) to enable the recruiter actions.

## Add your Instagram Reels

1. Open the Reel in Instagram and choose **Share → Copy link**. Copy the link to the individual Reel, not your profile.
2. Open `src/portfolio.ts` in VS Code and replace `videos: [] as Video[],` with the block below.
3. Replace the sample title, role, tools, and link with your own. For more Reels, copy the `{ ... },` entry inside the brackets. Reels appear in the order you list them.

```ts
videos: [
  {
    title: 'Your Reel title',
    role: 'Shot and edited',
    tools: ['Your camera or phone', 'Your editing app'],
    source: { kind: 'instagram', url: 'https://www.instagram.com/reel/REPLACE_ME/' },
  },
] as Video[],
```

Use public Reels and test each link in a signed-out browser. Instagram may still ask visitors to log in. Reels open in a new tab when clicked; the portfolio doesn’t load an Instagram embed or autoplay anything. For in-page playback, put an MP4 you have permission to share in `public/` and use `source: { kind: 'file', url: 'your-video.mp4' }`. Add a `captions` filename for a `.vtt` file if the clip has speech. Public YouTube and Drive links also work with `kind: 'youtube'` or `kind: 'drive'`.

## Run locally

Install Node.js 22 (22.12 or newer) and pnpm 10. Unzip the project, open its folder in VS Code, then run these commands in the terminal:

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open the local URL printed in the terminal. After editing, run `pnpm build` to generate the `dist` folder for deployment.

## Get a free shareable link

1. Put this project in a GitHub repository.
2. In [Netlify](https://app.netlify.com/), create a new project by importing that repository.
3. Use `pnpm build` as the build command and `dist` as the publish directory. Deploy.
4. Share the generated `https://…netlify.app` URL. You can change the site name in Netlify’s project settings.

Without GitHub, run `pnpm install` and `pnpm build` locally, then upload the resulting `dist` folder to [Netlify Drop](https://app.netlify.com/drop).
