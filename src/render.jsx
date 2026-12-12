import { renderToString, renderToStaticMarkup } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import App from "./App";
import { tools } from "./data/tools";
import { baseUrl } from "./data/guides";

export const pages = [
  { path: "/", title: "Free Online Image Tools", summary: "Convert JPG, PNG and WebP files, resize photos and compress images locally with AIO Converter. No account or file upload required." },
  ...tools.filter(tool => tool.path).map(tool => ({ ...tool.guide, path: tool.path, legacy: "/tools/" + tool.slug })),
  { path: "/404", title: "Page not found", noindex: true },
];

function metadata(page) {
  const title = page.title + " | AIO Converter";
  const url = baseUrl + page.path;
  if (page.noindex) return <><title>{title}</title><meta name="robots" content="noindex" /></>;
  const schema = {
    "@context": "https://schema.org",
    "@type": page.legacy ? "WebApplication" : "WebSite",
    name: page.legacy ? page.title : "AIO Converter",
    url, description: page.summary,
    ...(page.legacy && { applicationCategory: "MultimediaApplication", operatingSystem: "Any", isAccessibleForFree: true }),
  };
  return <>
    <title>{title}</title>
    <meta name="description" content={page.summary} />
    <link rel="canonical" href={url} />
    <meta property="og:title" content={title} />
    <meta property="og:description" content={page.summary} />
    <meta property="og:url" content={url} />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="AIO Converter" />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replaceAll("<", "\\u003c") }} />
  </>;
}

export function render(template, page) {
  const html = renderToString(<StaticRouter location={page.path}><App /></StaticRouter>);
  return template.replace(/<title>.*?<\/title>/, () => renderToStaticMarkup(metadata(page)))
    .replace('<div id="root"></div>', () => '<div id="root">' + html + '</div>');
}
