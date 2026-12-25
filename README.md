# Dhruva Choudhary

A static portfolio built with HTML, CSS and vanilla JavaScript. No build step
or package installation is needed.

## Run locally

From the repository root, start a local server:

```sh
python3 -m http.server 8000
```

Open <http://localhost:8000> in a browser.

## Hosting options

I could host this site with Amplify or S3, but I have not deployed it that way.

### Amplify

1. I would connect the GitHub repository to Amplify.
2. I would choose the branch to deploy.
3. I would deploy the site.

When I push changes to the selected branch, Amplify redeploys the site and
provides HTTPS.

### S3

1. I would create a bucket.
2. I would upload the site files.
3. I would enable static website hosting and set `index.html` as the index document.
4. I would turn off the Block Public Access settings that prevent the public-read policy from working.
5. I would add a bucket policy that allows public read access to the site files.
6. The S3 website endpoint supports HTTP only, so I would use CloudFront for HTTPS.

A public-read policy makes bucket objects readable by anyone, so store only
public website files in that bucket.

## Files

- `index.html` — page content and sections
- `css/style.css` — responsive styles
- `js/script.js` — responsive navigation
