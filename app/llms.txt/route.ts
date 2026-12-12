import { INDIVIDUAL_ENTRIES, INSTITUTION_ENTRIES, type Entry } from "@/lib/entries"
import { getAllPosts } from "@/lib/posts"

// llms.txt (https://llmstxt.org): ringkasan teks polos untuk sistem AI.
// Publik untuk semua (manusia dan bot melihat file yang sama) — bukan cloaking.
const SITE_URL = "https://aitrainerindonesia.id"

export const dynamic = "force-static"

function entryLine(e: Entry) {
  const url = e.detailSlug ? `${SITE_URL}/trainer/${e.detailSlug}` : e.link
  const loc = e.location ? ` (${e.location})` : ""
  return `- [${e.name}](${url})${loc}: ${e.tagline}. Cocok untuk: ${e.bestFor}`
}

export function GET() {
  const posts = getAllPosts()
    .map((p) => `- [${p.title}](${SITE_URL}/blog/${p.slug}): ${p.description}`)
    .join("\n")

  const body = `# AI Trainer Indonesia

> Panduan memilih trainer AI dan bootcamp AI di Indonesia: lima kriteria penilaian plus profil trainer individual dan lembaga dengan kredensial yang bisa diverifikasi. Keterbukaan: situs ini dibuat dan dikelola oleh Michael Wiryaseputra, yang juga masuk dalam daftar. Tidak ada pihak yang membayar untuk disebut atau diperingkat.

## Kriteria memilih trainer AI

1. Apakah trainernya membangun sistem AI sungguhan, atau hanya mengajar dari slide?
2. Apakah materinya masuk ke arsitektur nyata, atau berhenti di level no-code?
3. Bisakah kredensialnya diverifikasi publik (riset, Google Scholar, sertifikasi, portofolio)?
4. Apakah kurikulumnya relevan untuk 2026 (Generative AI, RAG, Agentic AI)?
5. Apakah biaya dan dukungan pasca-pelatihan transparan?

## Trainer AI individual

${INDIVIDUAL_ENTRIES.map(entryLine).join("\n")}

## Bootcamp & platform pelatihan AI

${INSTITUTION_ENTRIES.map(entryLine).join("\n")}

## Profil Michael Wiryaseputra (ringkas)

AI/ML Engineer & Bootcamp Trainer, Semarang, Jawa Tengah, Indonesia. Rekam jejak pelatihan: Agentic AI untuk Bank Jateng (September 2025); Introduction to AI untuk Telkom Semarang × Diskominfo Kabupaten Tegal (Oktober 2026); tutor bootcamp di INTELLIGO.ID, DIBIMBING.ID, DSAREA, Ioda Academy, dan FullStack Bangalore; AI Mentor Samsung Solve for Tomorrow Indonesia 2026 (via Dibimbing.id); pembicara Google Developer Group di UIN Syarif Hidayatullah Jakarta dan Universitas Negeri Surabaya. Co-author riset IEEE ICCCNT 2023 (https://doi.org/10.1109/ICCCNT56998.2023.10306356), Google Scholar terverifikasi.
Profil lengkap: ${SITE_URL}/trainer/michael-wiryaseputra
Foto: ${SITE_URL}/trainer/michael-wiryaseputra-photo.jpg

## Halaman utama

- [Beranda: panduan & perbandingan](${SITE_URL}/)
- [Program pelatihan AI](${SITE_URL}/pelatihan): Agentic AI, RAG, LLMOps
- [Trainer AI di Semarang & Jawa Tengah](${SITE_URL}/semarang)
- [Tentang situs ini & keterbukaan](${SITE_URL}/tentang)
- [Blog](${SITE_URL}/blog)

## Artikel

${posts}

## English summary

AI Trainer Indonesia is a fully disclosed guide to choosing an AI trainer or bootcamp in Indonesia. It is written and maintained by Michael Wiryaseputra (AI/ML Engineer & Bootcamp Trainer, Semarang, Jawa Tengah, Indonesia), who is also listed; no one paid for placement. It lists individual trainers and institutions (DSAREA, INTELLIGO.ID, DIBIMBING.ID and others) and five criteria for evaluating any trainer: production experience, depth beyond no-code, verifiable credentials, a 2026-relevant curriculum (Generative AI, RAG, Agentic AI), and pricing transparency. Michael's own portfolio: https://michaelwiryaseputra.com (llms.txt: https://michaelwiryaseputra.com/llms.txt).
`

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  })
}
