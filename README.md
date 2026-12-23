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
- `_data/gallery.yml`: jobs and photos on the Gallery page
- `_layouts/default.html`: header, call section and footer shared by every page
- `assets/css/style.css`: colors and styling
- `assets/images/`: photos and logo
- `logo/`: large logo files for print, in green, black and white (not published with the site)
- `assets/fonts/`: Bitter, used for headings and the business name

## Before it goes live

Anything still in [brackets] in these files shows up highlighted on the site.

- [x] Set `url` in `_config.yml` to the real domain
- [ ] Put the site online at americantreedmv.com, then submit `/sitemap.xml` in Google Search Console
- [ ] Replace the placeholder reviews in `_data/reviews.yml` with real ones
- [ ] Replace the placeholder jobs in `_data/gallery.yml` with real photos
- [x] Connect the contact form with `form_endpoint` in `_data/business.yml`, then send a test message
- [ ] Paste the Google Analytics Measurement ID into `analytics_id` in `_data/business.yml`
- [ ] Add photos where the site says "Photo"
- [ ] Confirm the Maryland tree expert license is renewed (it expires December 31, 2026)
