# Aerostar Edge website

Static pages. There is nothing to install or build.

```
index.html          home page (must stay outside the folders)
pages/              the other 70 web pages
  courses, aviation, career-skills           course lists
  cabin-crew, ai-for-all, digital-marketing… one page for each of the 9 courses
  ai-series, ai-for-…, ai-in-your-language   AI Series and its 12 plans
  career-paths, …-path                       career paths
  join, login, enrol, my-learning, lesson, assessment, certificate
  about, placement, contact, universities, nep-2020
  articles and article-…, blog and blog-…
images/             all photos
styles.css          shared design
universities.css, home.css, nep.css, articles.css, blog.css, pages.css   design for those pages
theme: heading text is --ink, main colour is --blue, #111936 is used only in the footer (--footer)
home.js             home page offers, filters and job goals
script.js           menu, banners, questions
pages.js            course filters, sign up, log in, enrol, lesson, assessment, certificate, contact
blog.js             blog topics and search
manrope.woff2       font
```

## Before launch

These parts are a preview and send nothing yet: join, log in, enrol and payment, lessons, assessment, certificate check, contact and meeting forms.
Connect them to your own server in `pages.js` and `script.js`. Course fees are shown as ₹X,XXX: set them in `FEES` in `pages.js` and in each course page.

## Put it online with GitHub Pages

1. In the repository choose **Add file > Upload files**.
2. Drag in **everything**, including the `images` and `pages` folders. Keep the folders as they are.
3. Choose **Commit changes**.
4. Open **Settings > Pages**. Set Source to **Deploy from a branch**, the branch to **main** and the folder to **/ (root)**, then save.
5. After a minute or two the site is live at `https://YOUR-USERNAME.github.io/YOUR-REPOSITORY/`.
