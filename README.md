# American Tree Service

A simple Jekyll website.

## Preview it on your computer

First time only:

    bundle install

Then:

    bundle exec jekyll serve

Open http://localhost:4000.

## Where things are

- `_data/business.yml`: business name, phone number, location, service area, zip codes and start year
- `_data/navigation.yml`: menu links
- `index.html`: homepage text
- `about.html`: About us, including the year the business started
- `faqs.html`: zip codes, free estimates and equipment is at the top of the file
- `_data/services.yml`: services, shown on the homepage and FAQs
- `_data/reviews.yml`: customer reviews
- `contact.html`: contact page and form
- `assets/js/contact-form.js`: sends the form and shows the thank-you message (its wording is in `contact.html`)
- `_data/gallery.yml`: jobs and photos on the Gallery page
- `_layouts/default.html`: header, call section and footer shared by every page
- `assets/css/style.css`: colors and styling
- `assets/images/`: photos and logo
- `logo/`: large logo files for print, in green, black and white (not published with the site)
- `assets/fonts/`: Bitter, used for headings and the business name

## Before it goes live

Anything still in [brackets] in these files shows up highlighted on the site.

- [ ] Put the site online at americantreedmv.com, then submit `/sitemap.xml` in Google Search Console
- [ ] Replace the placeholder reviews in `_data/reviews.yml` with real ones, then delete `published: false` in `reviews.html`
- [ ] Replace the placeholder jobs in `_data/gallery.yml` with real photos, then delete `published: false` in `gallery.html`
- [ ] Paste the Google Analytics Measurement ID into `analytics_id` in `_data/business.yml`
- [ ] Add photos: set `show_photo_placeholders: true` in `_data/business.yml` to see where they go
