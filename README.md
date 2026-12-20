# Empower Edutech

A responsive, illustrated website for students exploring career counselling, college admissions, scholarships and spot admission.

## Preview locally

Open [index.html](./index.html) in a browser after cloning or downloading the repository. This single file includes the artwork, fonts, CSS and JavaScript, so it works offline without a server.

For the version with separate assets, open [website/index.html](./website/index.html) and keep the `website` folder together.

## Edit and rebuild

Use Node.js 22 and npm. From the root of the project, install the locked dependencies and build both previews.

```sh
npm ci
node build.cjs
```

After an edit, run `node build.cjs` again and refresh the browser. The build replaces the root `index.html` and the generated files in `website/`.

| Source | What to change |
| --- | --- |
| [home.html](./home.html) | Page structure, headings, FAQs and contact information |
| [content.json](./content.json) | Service names, card summaries and detail text |
| [style.css](./style.css) and [responsive.css](./responsive.css) | Typography, colours, layout and screen-size adjustments |
| [app.js](./app.js) | Navigation, service dialogs, enquiry preview and motion controls |
| [rider.svg](./rider.svg) and [surfer.svg](./surfer.svg) | Articulated characters. Keep the group names used by the animation code. |
| [book.svg](./book.svg) and [artwork/scenes.webp](./artwork/scenes.webp) | Brand symbol and service illustrations |
| [build.cjs](./build.cjs) | Template assembly and local asset bundling |

## Check the interface

- Review the desktop layout at 1440 × 900 and 1280 × 720. Check the mobile layout at 412 × 915, 320 × 915 and 320 × 568.
- Press Tab to reveal **Skip to content**. Open a service with **View details**, check that Tab stays in the dialog, then use Escape to close it.
- Try **Motion off** in the footer or mobile menu. The page also responds to the operating system’s reduced-motion setting.
- With sample details, select **Review enquiry** and then **Edit details**. Check that the draft wraps correctly and that the form retains the entered text.

## Enquiry preview

The browser prepares the draft locally. **Review enquiry** does not send a message or book a session. The existing WhatsApp and email controls can open an external app. Their destinations are unverified. No submission backend or deployment workflow is included.

## Credits

The interface uses DM Sans, Phosphor Icons, GSAP with ScrollTrigger, and Lenis. See [third-party credits and licences](./website/Credits.txt).
