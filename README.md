# BrickMMO Website

A static portfolio using HTML, Bootstrap 5.3.3, Roboto, a small amount of CSS, and vanilla JavaScript. No backend or build step is required.

## Preview

Open this folder in VS Code and use Live Server on `index.html`, or open the file directly in a browser. Internet access is needed for Bootstrap, Roboto, the CDN logos, and YouTube embeds.

## Content

- `index.html`: homepage, project links, about, and contact.
- `smart-city.html`, `lystex.html`, `poster.html`, `cdmo.html` and `logos.html`: individual project detail pages.
- `images/`: uniquely coloured temporary PNGs for each project cover and gallery.
- `videos/sample-project.mp4`: supplied video used for the homepage, Smart City, and LYSTEX.
- `css/styles.css`: the few styles not covered by Bootstrap.
- `js/main.js`: video pause/play, mobile navigation.

Replace temporary images with actual images, then update filenames in the HTML if the file extensions change. Replace the video source for any video hero, or use the image hero on Poster as an example. The gallery uses Bootstrap Carousel, with square indicators and previous/next controls. Add or remove carousel items and the matching indicators together.

The example YouTube embed is CodeAdam's MAMP PHP tutorial (linked by CodeAdam in their own public gist: https://gist.github.com/codeadamca/09efb674f54172cbee887f04f700fe7c). Direct playback has not been tested. Replace it with each project's official video ID, or remove the video section entirely.

Before publishing:
- Confirm the social URLs. Contact: support@brickmmo.com.
- Newsletter registration stays on this website. Set newsletterApiUrl in js/main.js to the new BrickMMO List API endpoint when available. It must accept POST form data (email), allow CORS for the site origin, and return JSON with a success boolean. Until configured, no email is sent. Review server-side validation and prepared statements before public deployment.
- Replace the placeholder descriptions, images, and videos with approved project content.
