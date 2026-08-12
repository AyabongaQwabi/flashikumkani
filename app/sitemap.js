import { releases } from "../lib/artistData";
import { SITE_URL } from "../lib/seo";

const staticRoutes = [
  { path: "/", priority: 1, changeFrequency: "weekly" },
  { path: "/music", priority: 0.9, changeFrequency: "weekly" },
  { path: "/story", priority: 0.7, changeFrequency: "monthly" },
  { path: "/media", priority: 0.7, changeFrequency: "weekly" },
  { path: "/connect", priority: 0.5, changeFrequency: "yearly" }
];

export default function sitemap() {
  const now = new Date();

  const staticEntries = staticRoutes.map((route) => ({
    url: `${SITE_URL}${route.path}`,
    lastModified: now,
    changeFrequency: route.changeFrequency,
    priority: route.priority
  }));

  const releaseEntries = releases.map((release) => ({
    url: `${SITE_URL}/music/${release.slug}`,
    lastModified: new Date(`${release.release_date}T00:00:00`),
    changeFrequency: "monthly",
    priority: 0.6
  }));

  return [...staticEntries, ...releaseEntries];
}
