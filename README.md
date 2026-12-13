# Anthony Jones Jr. · Analyst portfolio

A Next.js App Router portfolio with professional work summaries, an experience timeline, and email contact.

## Run locally

Use Node.js 24 LTS. From the folder containing `package.json`:

```sh
npm ci
npm run dev
```

Open http://localhost:3000. Use `npm run lint` and `npm run build` to check changes.

## Publish on Vercel

1. Unzip the project and push the contents of the `anthony-portfolio` folder to a repository in your personal GitHub account.
2. In Vercel, select **Add New → Project**, connect GitHub, and import the repository under **Hobby** for personal use.
3. Keep the **Next.js** preset. If the repo contains an outer folder, select `anthony-portfolio` as the Root Directory. No environment variables are needed.
4. Select **Deploy**. Open the generated `.vercel.app` URL and check the Work, Experience, and Contact pages before sharing.

[Vercel Git deployment documentation](https://vercel.com/docs/git) · [Hobby plan](https://vercel.com/docs/plans/hobby)

## Add a case study

Add a uniquely named entry in `src/data/projects.ts` to create a card and detail page. Describe the business question in `context`, your individual work in `contribution`, and the documented use or outcome in `application`. Add a public artifact link only if you have permission to share the material. Label sample or synthetic data explicitly and attribute team results accurately.

The current work summaries are based on the supplied resume and Medline work summary. Update the Experience page when role dates or responsibilities change. The public contact uses the email address on the supplied resume.
