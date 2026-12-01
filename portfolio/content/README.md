# How to Edit Your Portfolio Content

All of the text, images, links, and settings for your portfolio live in this folder. You never need to touch any code files to change what appears on your site.

## Files

- **site.json** — All your personal content (name, title, bio, projects, skills, education, experience, social links, etc.)
- **seo.json** — SEO metadata (page title, description, site URL)

## How to Change Things

### Change your name, title, or intro text
Open `site.json` and edit the `"name"`, `"title"`, or `"intro"` fields.

### Change the About section
Edit the `"about"` array in `site.json`. Each string in the array becomes a paragraph.

### Replace your photo
1. Put your new photo in `../public/images/` (use WebP format, at least 400×500px)
2. In `site.json`, change `"photo"` → `"src"` to the path, e.g. `"/images/your-photo.webp"`
3. Update `"alt"` with a description of the photo
4. Set `"width"` and `"height"` to match your image dimensions

### Add or edit a project
In `site.json`, find the `"projects"` array. Each project has:
- `"title"` — project name
- `"description"` — short description (under 250 characters)
- `"image"` — screenshot (put the image in `../public/images/`, use 1200×750 or 16:10 aspect ratio)
- `"tech"` — list of technologies used
- `"github"` — link to the GitHub repository
- `"demo"` — (optional) link to a live demo
- `"order"` — number that controls the display order (lower numbers appear first)

To add a project, copy an existing entry and change the values. To remove one, delete the entire `{...}` block.

### Add or edit education
In `site.json`, find the `"education"` array. Each entry has degree, institution, year, and optional CGPA and highlights.

### Add or edit skills
In `site.json`, find the `"skills"` array. Each group has a category name and a list of items. Add new categories by adding a new `{"category": "...", "items": [...]}` entry.

### Add experience
In `site.json`, find the `"experience"` array. Add entries with role, company, start date, end date, and bullet points. If this array is empty, the Experience section is hidden on the site.

### Hide or show a section
In `site.json`, find the `"sectionOrder"` array. Set `"visible": false` on any section to hide it. For example, to hide the skills section:
```json
{ "id": "skills", "visible": false }
```

### Reorder sections
Change the order of items in the `"sectionOrder"` array. The site displays sections in the order they appear in this list.

### Change social links
In `site.json`, find the `"social"` array. Set `"visible": false` to hide a link. Add new ones by copying an existing entry.

### Replace your resume
Put your new PDF in `../public/` and update `"resumeUrl"` in `site.json` to match the filename (e.g. `"/chinmoy-sarkar-resume.pdf"`).

### Change the booking link
Edit `"bookingUrl"` in `site.json` with your Cal.com, Calendly, or Google Calendar scheduling URL.

### Change SEO metadata
Edit `seo.json` to change the page title, description, or other SEO fields.

## After Making Changes

1. Run `npm run build` in the `portfolio/` folder to rebuild the site
2. Push to `main` to deploy automatically (if Cloudflare secrets are set up)

## If the Build Fails

The build validates your content. If something is wrong, the error message will tell you which file and field has the problem. Common issues:
- Empty required fields (name, title, email, etc.)
- Invalid email format
- Invalid URL format
- Missing required fields in a project or education entry
