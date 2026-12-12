import type { MetadataRoute } from "next"
import { getAllPosts } from "@/lib/posts"
import { getAllTrainerSlugs, getTrainerDetail } from "@/lib/trainer-detail"

const SITE_URL = "https://aitrainerindonesia.id"

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllPosts().map((post) => ({
    url: `${SITE_URL}/blog/${post.slug}`,
    lastModified: new Date(post.date),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }))

  const trainers = getAllTrainerSlugs().map((slug) => ({
    url: `${SITE_URL}/trainer/${slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.9,
    images: (() => {
      const t = getTrainerDetail(slug)
      return t ? [t.photo, ...(t.extraPhotos ?? [])].map((p) => `${SITE_URL}${p}`) : []
    })(),
  }))

  return [
    {
      url: SITE_URL,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
      images: [`${SITE_URL}/trainer/michael-wiryaseputra-photo.jpg`],
    },
    {
      url: `${SITE_URL}/tentang`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/pelatihan`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/semarang`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/blog`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    ...trainers,
    ...posts,
  ]
}
