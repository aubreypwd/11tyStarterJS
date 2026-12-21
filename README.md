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

`portless.json` uses the name `11tyStarterJS` and the `serve` script. Eleventy runs directly; it is not wrapped in Node watch mode. Explicit watch targets cover `content/`, `css/`, `js/`, `md/`, `global/`, and `enqueue.js`, alongside Eleventy's normal watching for includes, data, configuration, dependencies, and passthrough assets.

The normal build runs output cleanup through npm's prebuild lifecycle. The alternate debug and path-prefix scripts remain in [package.json](package.json); they do not all run that cleanup step.

## Published pages

| Route | Source |
| --- | --- |
| `/` | [Index.11ty.js](content/Index.11ty.js) |
| `/blog/` | [Blog.11ty.js](content/Blog.11ty.js) and [posts](content/blog/) |
| `/blog/handoff/` | Example category archive, linked from posts |
| `/feed/feed.xml` | Atom feed with the ten most recent posts |
| `/primary-business-category/` | [PrimaryBusinessCategory.11ty.js](content/PrimaryBusinessCategory.11ty.js), four sample services |
| `/secondary-category-a/` | [SecondaryCategoryA.11ty.js](content/SecondaryCategoryA.11ty.js), five sample services |
| `/secondary-category-b/` | [SecondaryCategoryB.11ty.js](content/SecondaryCategoryB.11ty.js), five text-led sample services |
| `/thank-you-for-contacting-us/` | [ThankYouContact.11ty.js](content/ThankYouContact.11ty.js) |
| `/privacy-policy/` | [PrivacyPolicy.11ty.js](content/PrivacyPolicy.11ty.js) |
| `/terms-of-service/` | [TermsOfService.11ty.js](content/TermsOfService.11ty.js) |
| `/404.html` | [NotFound.11ty.js](content/NotFound.11ty.js) |
| `/sitemap.xml` | [Sitemap.xml.11ty.js](content/Sitemap.xml.11ty.js) |

Home places Services after About and Testimonials. Category places Services before them. Both layouts and Page put TrustBar immediately after an enabled Hero. The homepage rows link to the three category pages; category-page rows show individual services. There is one contact form and one contact confirmation page. The confirmation and 404 pages retain robots directives; the sitemap includes pages with a published URL unless their robots metadata contains `noindex`.

The published routes and passthrough assets are listed above. Rendered browser appearance and live reload across every watch target have not been exhaustively checked.

## Source organization

| Location | Responsibility |
| --- | --- |
| `content/` | Pages, sitemap, and blog posts. |
| `md/` | Markdown bodies for pages and blog posts. |
| Root Eleventy modules | `eleventy.config.js` configures the build. `enqueue.js`, `partials.js`, and `shortcodes.js` provide build support. |
| `global/` | Shared classes and functions registered for templates to use globally. |
| `_includes/layouts/` | Base document, Home and Category compositions, Page content, Blog and Post layouts. |
| `_includes/partials/sections/` | Header, Footer, Hero, PageContent, Services, TrustBar, About, Testimonials, Contact, and ServiceAreas. |
| `_includes/partials/components/` | Section wrappers, content rendering, links, buttons, branding placeholders, navigation, address, hours, schema, eyebrows, and post lists. |
| `_data/` | Business data, metadata, settings, testimonials, and events. |
| `css/layouts/` | Layout styles; Base's supporting styles are grouped under `css/layouts/Base/`. |
| `css/partials/` and `js/partials/` | Assets grouped by the section or component that owns them. |
| `static/` | Files copied to the output root, including images and the web manifest. |
| `_site/` | Generated output, recreated by the normal full build. |

The [partial registry](partials.js) makes components and sections available through `data.partials` by filename. Layouts are special partials that Eleventy renders directly. The enqueue function reads their asset registrations without adding them to `data.partials`.

Declare `static styles` and `static scripts` on the partial or layout that owns the files. Each numeric key sets the loading priority for one path relative to the project root. Lower numbers load first. See [Header](_includes/partials/sections/Header.11ty.js) for both kinds of asset and [Base](_includes/layouts/Base.11ty.js) for global defaults.

[The enqueue function](enqueue.js) reads each distinct path once per build, even when multiple classes register it. The lowest priority wins. Equal priorities follow path order within partials, then layouts. Base passes `data.enqueue.styles` and `data.enqueue.scripts` to Eleventy’s bundle plugin, and PurgeCSS filters styles for each page.

Edit shared navigation in [NavigationLinks.11ty.js](_includes/partials/components/NavigationLinks.11ty.js). Footer adds its legal links through `additionalLinks`, using each label as the key and its destination as the value.

Set `title` in page data. Base’s `eleventyComputed.title` adds the configured separator and business name. Post Heroes and listing links use the original post heading. A missing or blank title becomes “Unknown title”. Set `Hero.heading` independently for the visible H1.

### Writing pages

Pages with external Markdown extend [MarkdownContent](global/MarkdownContent.js). It loads the same-named Markdown file from `md/` and creates an empty one if it is missing. Blog posts extend [BlogMarkdownContent](global/BlogMarkdownContent.js), which extends MarkdownContent and loads same-named files from `md/blog/`. Set `mdContent` in `super.data( data )` to use a different file. We usually put configuration in JavaScript and editable copy in Markdown, including the permalink. Other page fields can come from either file. Pages composed entirely of sections can use a plain class.

[ThankYouContact.md](md/ThankYouContact.md) holds the title, description, Hero copy and body. [ThankYouContact.11ty.js](content/ThankYouContact.11ty.js) controls the URL, indexing and which sections appear. Indent YAML with spaces. Eleventy’s merge combines nested fields such as `Hero.heading` and `Hero.showCallsToAction`. JavaScript wins for overlapping text and boolean settings. Arrays combine, so keep each list in one file.

`MarkdownContent` passes the body without front matter and the merged page data to Eleventy’s RenderPlugin. Override `render( data )` for custom output. In an async override, use `await super.render( data )` to include the Markdown body.

Eleventy registers each named default class exported by a JavaScript file under `global/` on `globalThis` before loading templates. Use a unique class name matching the filename. Templates can extend these classes without imports.

Eleventy passes that output to the layout as `data.content`. Leave `content` out of the page’s `data()` so it cannot overwrite the rendered HTML. Rendering in the page also makes the same body available to post listings and the feed.

Markdown files can use Nunjucks expressions, conditionals, and [shortcodes](shortcodes.js). For example, [ThankYouContact.md](md/ThankYouContact.md) renders a Link partial. Use the partial’s exact class name and put block partials on their own lines with blank lines around them.

```njk
Call {{ formatPhone( schema.localBusiness.telephone ) }}.

{% renderPartial "Link", { content: "Okay", attributes: { class: "Button", href: "/" } } %}
```

Home, Category, and Page display the optional body after TrustBar. Blog displays it above the posts on each archive page.

Home and Page use the `default` Hero with a large H1. Category selects `lab` (Local Area Blueprint), which displays the H1 as an eyebrow and `Hero.headline` as a prominent paragraph. A page can set `Hero.variation` explicitly. Direct calls to Hero accept the same options.

Only `Hero.heading` is required for the default variation. LAB also requires `Hero.headline`. Set `Hero.showLocation` or `Hero.showOwnerIntroduction` to true to include them. Supply `Hero.subheading` and `Hero.description` only when needed. Calls to action appear unless `Hero.showCallsToAction` is false.

Home and Category pass `Services` to the shared [Services partial](_includes/partials/sections/Services.11ty.js). Edit `Services.sectionHeader` and `Services.items` on each page.

In JavaScript, call `renderPartial( data, 'Services', data.Services )` or omit the options with `renderPartial( data, 'Address' )`. The Markdown shortcode supplies the current page data automatically. Put rendered child HTML in the named `content` option. The Section wrapper uses it for its child markup, while Content uses its own `content`, `renderMarkdown`, `contentVariation`, and optional `aside` settings.

Layouts receive child output through `data.content`. Shared Markdown, escaping, date, and element helpers live in [global/functions.js](global/functions.js) and are called directly. The title separator lives in [_data/settings.js](_data/settings.js).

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

Add a class extending `BlogMarkdownContent` in `content/blog/` and put its prose in `md/blog/` using the same filename. See [FirstPost.11ty.js](content/blog/FirstPost.11ty.js) and [FirstPost.md](md/blog/FirstPost.md). If its Markdown file is missing, `MarkdownContent` creates a blank one in `md/blog/`. Keep the title, description, permalink, date, optional tags, and draft status in Markdown front matter. Keep the layout and any code-based settings in JavaScript. The [folder data](content/blog/blog.11tydata.js) supplies the Post layout and posts collection. Set `draft: true` in the front matter for local previews.

[Blog.11ty.js](content/Blog.11ty.js) displays five full posts per page, newest first. Eleventy calls `pagination.before` to prepare the main blog and each category. Each item it returns represents one page with its own previous and next links. Categories and posts share `/blog/`, so choose distinct slugs. The Atom feed includes every published post and is discoverable through the alternate link in Base.

## Retained, disabled features

The partial showcase remains unpublished. `css/Starter.css` remains inactive legacy CSS.

## Adapting the starter

Replace the fictional identity in [_data/schema.js](_data/schema.js) and [_data/metadata.js](_data/metadata.js), then update page and section copy, testimonials, sample legal pages, images, social links, and contact destinations. The `.example` origin, 202-555-0148 phone number, and Example City address are deliberate placeholders.

Keep useful configuration and implementation scaffolding when an asset is not ready. Leave the relevant markup commented rather than deleting it. [TODO.md](TODO.md) distinguishes deferred assets from project-specific setup, and [AGENTS.md](AGENTS.md) records the development rules and accepted design decisions.
