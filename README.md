# Samridhi Sadan website

The website for **Samridhi Sadan**, a private 3-bedroom home in Coimbatore that guests can book as a whole or by the room. It is aimed at IT teams, business travellers, wedding parties, college seminars and visitors from abroad.

Live at **https://samridhisadanstays.com**

## What's here

| Path | What it is |
| --- | --- |
| `index.html` | The whole site in one page: photo tour, room-by-room booking builder, WhatsApp and email enquiry, location filter, partner pages and three switchable themes |
| `img/` | Room and exterior photos used on the page |
| `tour/` | Images for the photo tour |
| `email-setup/` | Google Apps Script (`Code.gs`) that emails website enquiries to the owner's Gmail, with setup steps in `SETUP-EMAIL.md` |
| `CNAME` | Custom domain for GitHub Pages |

It is a plain static site with no build step. To preview it, open `index.html` in a browser, or run:

```bash
python3 -m http.server 8000
```

then visit http://localhost:8000.

## Hosting

The site is served by GitHub Pages from the `main` branch, root folder, on the custom domain `samridhisadanstays.com`. Pushing to `main` publishes changes within a minute or two.

DNS for the domain:

| Type | Name | Value |
| --- | --- | --- |
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |
| CNAME | www | vinodtkn.github.io |

## Enquiry email

The booking form posts to a Google Apps Script web app that sends each enquiry to the owner's Gmail. Its URL is set in `index.html` in `const MAIL={endpoint:...}`. To change or redeploy the script, follow `email-setup/SETUP-EMAIL.md`.
