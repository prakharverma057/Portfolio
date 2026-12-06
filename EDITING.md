# Editing your portfolio (no code)

You edit everything (profile, experience, certificates, events, projects and skills) through simple forms at **Pages CMS**. When you click **Save**, the change goes to GitHub, and Netlify republishes your site on its own. It's usually live within 1–2 minutes.

## One-time setup (about 3 minutes)

1. Go to **https://app.pagescms.org**.
2. Click **Sign in with GitHub** and log in as `prakharverma057`.
3. When GitHub asks, click **Install** (or "Authorize") and allow access to the **Portfolio** repository. You can choose "Only select repositories" and pick just that one.
4. Back in Pages CMS, open **prakharverma057 / Portfolio**.
5. Pick the **main** branch (top-left), because that's the branch Netlify publishes.

That's it. Bookmark the page you land on.

## Day-to-day

| I want to… | Go to | Then |
|---|---|---|
| Change my headline, intro, stats or links | **Profile & links** | Edit the fields, then **Save** |
| Add a job | **Experience** | **+ Add an entry**, drag it to the top (newest first), then **Save** |
| Add a certificate | **Certificates** | **+ Add an entry**, then **Save**. The section appears on the site automatically. |
| Add a project or event | **Projects** / **Events** | **+ Add an entry**, upload a cover image, then **Save** |
| Add or rename a skill | **Skills** | Pick its group (Product / Leadership / Technology), then **Save** |
| Remove something | Any section | Use the entry's **⋯ / trash** icon, then **Save** |

Tips:
- **Short ID** must be unique, lowercase and without spaces, e.g. `acme-product-intern`.
- Every field is optional except the ones marked as required. Empty fields are simply hidden on the site.
- Each project, event and role has two descriptions: the **short description** appears on the card or list, and the **summary** and **detail sections** appear in the pop-up when someone clicks it.
- Images you upload are saved to `public/uploads/`.

## Checking that it went live

Open your Netlify dashboard → your site → **Deploys**. Each save shows up as a new deploy. Green "Published" means it's live. If a deploy ever fails, open it and copy the error. Saving the previous version of the entry fixes it too.
