# Toru Moriya · 3D Art & Creative Development

[Live portfolio](https://torumoriya.com/) · [Selected work](https://torumoriya.com/#work) · [Résumé](https://torumoriya.com/resume.pdf)

I study computer science with an emphasis in animation at Brigham Young University. This portfolio brings together my Maya environments and props, Blender models, Python game, and mobile app. Each project includes a short explanation and a process video, turntable, or app demo.

## Run locally

The site uses plain HTML, CSS, and JavaScript. From the repository root, run the following command with Python 3 installed.

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open [localhost:8000](http://localhost:8000/) and press Ctrl+C in the terminal when finished. No build step or AWS credentials are needed.

## Update the portfolio

| File | What to edit |
| --- | --- |
| [index.html](index.html) | Homepage, biography, navigation, and contact links |
| [style.css](style.css) | Typography, colors, and responsive layouts |
| [app.js](app.js) | Project descriptions, gallery filters, slideshow, and hash-based navigation |
| [resume.pdf](resume.pdf) | Public résumé |

Projects with tool labels starting with `Maya ·` or `Blender ·` appear in the slideshow and the 3D filter. Other projects appear under Software. Omit the process description for a looping render like [Vintage Record Player](https://torumoriya.com/#record-player). Keep project IDs stable so links such as [Moonlit Tower](https://torumoriya.com/#tower) keep working.

Place images and MP4 files in the repository root. Match filename capitalization exactly. When replacing the stylesheet, script, or résumé, update the corresponding `?v=` values in `index.html` to refresh browser caches.

## Deployment

Every push to `main` runs the [GitHub Actions workflow](.github/workflows/deploy.yml). Follow the [deployment history](https://github.com/torumoriya02/My-persomal-website/actions/workflows/deploy.yml) to check a release.

1. GitHub Actions checks JavaScript syntax and required files.
2. The runner obtains temporary AWS credentials through OpenID Connect (OIDC).
3. It uploads the site files to a private Amazon S3 bucket and invalidates the CloudFront cache.
4. It downloads each published file over HTTPS from CloudFront and compares it byte for byte with the repository copy.

Namecheap manages DNS for [torumoriya.com](https://torumoriya.com/) and [www.torumoriya.com](https://www.torumoriya.com/). CloudFront serves both addresses over HTTPS using an AWS Certificate Manager certificate. Keep the certificate validation CNAME records in place for automatic renewal.

The workflow uploads supported files from the repository root. Removing a file from Git leaves its previous copy in S3, so retired assets need separate cleanup.
