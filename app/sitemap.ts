import { siteConfig } from "../data/siteConfig";

export default function sitemap() {
  return [
    {
      url: siteConfig.siteUrl,
      lastModified: new Date().toISOString(),
      changefreq: "weekly",
      priority: 1.0
    },
    {
      url: `${siteConfig.siteUrl}/#about`,
      lastModified: new Date().toISOString(),
      changefreq: "monthly",
      priority: 0.75
    },
    {
      url: `${siteConfig.siteUrl}/#services`,
      lastModified: new Date().toISOString(),
      changefreq: "monthly",
      priority: 0.75
    },
    {
      url: `${siteConfig.siteUrl}/#featured-videos`,
      lastModified: new Date().toISOString(),
      changefreq: "monthly",
      priority: 0.75
    },
    {
      url: `${siteConfig.siteUrl}/#gallery`,
      lastModified: new Date().toISOString(),
      changefreq: "monthly",
      priority: 0.7
    }
  ];
}
