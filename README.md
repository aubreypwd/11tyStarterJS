# 11tyStarterJS: Northline & Co.

An Eleventy 3 starter with a local-business website and blog. Northline & Co., owner Alex Morgan, the service categories, contact details, service areas, and testimonials are sample content. The starter deliberately excludes membership, Products navigation, client imagery, downloaded fonts, and client analytics configuration.

## Development

Use Node 24 or newer. `.nvmrc` selects Node 24, `package.json` requires Node 24+, and Netlify is configured for Node 24.

| Command | Purpose |
| --- | --- |
| `npm install` | Install the declared dependencies. |
| `npm run start` | Run the Eleventy development server with its default port. |
| `npm run serve` | Run Eleventy with the PORT supplied by Portless. |
| `npm run build` | Clear `_site` and generate the complete site. |

`portless.json` uses the name `11tyStarterJS` and the `serve` script. Eleventy runs directly; it is not wrapped in Node watch mode. Explicit watch targets cover `content/`, `css/`, `js/`, and `md/`, alongside Eleventy's normal watching for includes, data, configuration, dependencies, and passthrough assets.

The normal build runs output cleanup through npm's prebuild lifecycle. The alternate debug and path-prefix scripts remain in [package.json](package.json); they do not all run that cleanup step.

## Published pages

| Route | Source |
| --- | --- |
| `/` | [Index.11ty.js](content/Index.11ty.js) |
| `/blog/` | [Blog.11ty.js](content/Blog.11ty.js) and [Markdown posts](content/blog/) |
| `/tags/` | Tag index and one archive per tag |
| `/feed/feed.xml` | Atom feed with the ten most recent posts |
| `/primary-business-category/` | [PrimaryBusinessCategory.11ty.js](content/PrimaryBusinessCategory.11ty.js), four sample services |
| `/secondary-category-a/` | [SecondaryCategoryA.11ty.js](content/SecondaryCategoryA.11ty.js), five sample services |
| `/secondary-category-b/` | [SecondaryCategoryB.11ty.js](content/SecondaryCategoryB.11ty.js), five text-led sample services |
| `/thank-you-for-contacting-us/` | [ThankYouContact.11ty.js](content/ThankYouContact.11ty.js) |
| `/privacy-policy/` | [PrivacyPolicy.11ty.js](content/PrivacyPolicy.11ty.js) and [Markdown](md/PrivacyPolicy.md) |
| `/terms-of-service/` | [TermsOfService.11ty.js](content/TermsOfService.11ty.js) and [Markdown](md/TermsOfService.md) |
| `/404.html` | [NotFound.11ty.js](content/NotFound.11ty.js) |
| `/sitemap.xml` | [Sitemap.xml.11ty.js](content/Sitemap.xml.11ty.js) |

The homepage and category pages share `layouts/Category.11ty.js`: each renders Hero, the TrustBar, a category content section with service rows, About, Testimonials, Contact, and ServiceAreas, with shared Header and Footer. The `Page` layout also places the TrustBar after Hero when Hero is enabled. The homepage rows link to the three category pages; category-page rows show individual services. There is one contact form and one contact confirmation page. The confirmation and 404 pages retain robots directives; the sitemap includes pages with a published URL unless their robots metadata contains `noindex`.

The published routes and passthrough assets are listed above. Rendered browser appearance and live reload across every watch target have not been exhaustively checked.

## Source organization

| Location | Responsibility |
| --- | --- |
| `content/` | Page templates, sitemap, and blog posts. |
| `_includes/layouts/` | Base document, Category composition, Page content, Post layout, and a scaffold. |
| `_includes/partials/sections/` | Header, Footer, Hero, TrustBar, About, Testimonials, Contact, and ServiceAreas. |
| `_includes/partials/components/` | Section wrappers, content rendering, links, buttons, branding placeholders, navigation, address, hours, schema, eyebrows, and post lists. |
| `_includes/utils/UnheadSchema.11ty.js` | JSON-LD graph rendering. |
| `_data/` | Business data, metadata, settings, testimonials, events, helpers, and the partial registry. |
| `css/layouts/` | Layout styles; Base's supporting styles are grouped under `css/layouts/Base/`. |
| `css/partials/` and `js/partials/` | Assets grouped by the section or component that owns them. |
| `md/` | Markdown read by its owning page template. |
| `static/` | Files copied to the output root, including images and the web manifest. |
| `_site/` | Generated output, recreated by the normal full build. |

The partial registry discovers nested class templates and exposes unique filename-based keys through `data.partials`.

Page-specific section settings live under `sections`, keyed by the exact section slot name that the layout renders. Nested objects let a page override one option without restating the section's other settings. A page can tune a section header or skip a section like this:

```js
sections: {
	Testimonials: {
		sectionHeader: {
			heading: 'What Customers Say',
		},
	},
	Contact: {
		render: false,
	},
},
```

The layout keeps responsibility for which sections exist and their order; a missing section entry uses that section's defaults. The root `description` stays the SEO meta description, while visible Hero copy belongs under `sections.Hero`. `Category.layoutVariation` selects the home or category composition; `sections.Hero.headingLayout` describes the Hero's heading structure. Repeatable components receive options at each render call from their owning section, so each instance stays independently configurable.

Partials use a consistent `render( data, options )` call when they need caller options; partials without options use `render( data )`. Put rendered child HTML in the named `content` option. The Section wrapper uses it for its child markup, while Content uses its own `content`, `renderMarkdown`, `contentVariation`, and optional `aside` settings.

Layouts receive child output through `data.content`. Shared file, Markdown, escaping, date, element, and asset-registry helpers live in [_data/functions.js](_data/functions.js). The title separator lives in [_data/settings.js](_data/settings.js).

## Current visual direction

- All typography uses the single `--font-SansSerif` system stack. Components own their typography.
- The palette is blue and orange, defined in [colors.css](css/layouts/Base/colors.css).
- The Hero card spans the available Hero content width over an [Unsplash office image](https://images.unsplash.com/photo-1497366811353-6870744d04b2).
- Portrait, category images, and header/footer logos use remote placehold.co images.
- Everything is square and has no drop shadow. Filled buttons are borderless; transparent buttons retain borders.
- About has a square portrait and no signature. Sample testimonials have a centered fictional-review notice and no quote decoration.
- Contact is titled “Contact Us,” uses a generic Message textarea without placeholder text, and puts Address and Hours in separate responsive columns. It has no building-directions section or phone icons.
- The borderless Google Maps embed shows Central Park, New York, explicitly as a sample location rather than the fictional business address.

Components own their layout in plain CSS. The named media queries are exclusive ranges: mobile below 520px, tablet from 520px to below 1024px, lowres from 1024px to below 1400px, and highres from 1400px upward. `--below-highres` combines the first three. Definitions live in [breakpoints.css](css/layouts/Base/breakpoints.css); intentional component-specific and preference queries remain literal. [responsive.css](css/layouts/Base/responsive.css) assigns fixed type and spacing tokens within those ranges.

## Bundles, metadata, and forms

Both serve and build collect styles and scripts through Eleventy's bundle support. JavaScript is minified as ESM. The completed CSS bundle goes through PostCSS custom-media expansion, PurgeCSS, and CSS minification. HTML is minified last. The pipeline preserves CSS custom properties, its runtime-selector safelist, preformatted whitespace, and JSON-LD. Ordinary HTML comments are removed from generated pages.

Base emits canonical URLs, robots directives when present, and the shared business/WebSite/WebPage schema graph. Posts add Article schema. A populated page FAQ array generates FAQ schema; there is currently no published FAQ example after the membership removal.

Open Graph and Twitter text metadata are active. Image metadata is retained as commented code in [Base.11ty.js](_includes/layouts/Base.11ty.js), ready for `/img/social.webp`. Its 1200×630 dimensions and descriptions are placeholders to update with the actual image.

Favicon and manifest icon references are active, but the icon files are intentionally absent. Their expected filenames are listed in [TODO.md](TODO.md). The business schema uses the same placeholder logo and portrait URLs as the site; geographic coordinates and a business-map URL remain commented until a real location is supplied.

Save ready-to-serve images in `static/img/` and use `/img/` URLs. Put icons beside the manifest in `static/`. Eleventy copies these files unchanged.

The contact form retains Netlify-compatible markup and its local thank-you action. Call, text, and email links use the fictional telephone and email values in the business schema. Testimonial destinations without official URLs use `#`. Facebook and Instagram use invented `northlineandco.demo` profile URLs. Working internal routes and section anchors remain intact. Links stay in the current tab.

No analytics script or client identifier is included. Paste your Umami script into the HTML comment placeholder in Base and add `eleventy:ignore` to its script tag. Optional event attributes remain supported by shared Link and Button rendering.

## Blog

Add a Markdown file under `content/blog/` with a title, date, description and optional tags. The shared folder data assigns the Post layout and posts collection. Use `draft: true` for local previews only. The index lists three posts per page, newest first. Individual posts link to their chronological neighbors. The Blog layout passes rendered HTML to Content without processing Markdown twice.

## Retained, disabled features

The partial showcase, page scaffold, and generic class templates remain unpublished.

These are retained starting points, not active site features. Re-enable their routes, collections, and asset registrations together when a project needs them. `css/Starter.css` remains inactive legacy CSS.

## Adapting the starter

Replace the fictional identity in [_data/schema.js](_data/schema.js) and [_data/metadata.js](_data/metadata.js), then update page and section copy, testimonials, sample legal pages, images, social links, and contact destinations. The `.example` origin, 202-555-0148 phone number, and Example City address are deliberate placeholders.

Keep useful configuration and implementation scaffolding when an asset is not ready. Leave the relevant markup commented rather than deleting it. [TODO.md](TODO.md) distinguishes deferred assets from project-specific setup, and [AGENTS.md](AGENTS.md) records the development rules and accepted design decisions.
