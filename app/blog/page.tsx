import type { Metadata } from 'next'
import { getArtigos, getArtigosDestaque, getArtigosGames } from '@/lib/blog-data'
import { BlogListagem, type ItemBlog } from '@/components/BlogListagem'
import { SITE_URL } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Blog — Guias, Comparativos e Builds | BestHard',
  description: 'Guias completos de hardware, comparativos de processadores, GPUs e monitores, e builds de PC gamer para todos os orçamentos.',
  alternates: { canonical: `${SITE_URL}/blog` },
}

const CAT_COR: Record<string, string> = {
  guias: '#00E5FF',
  comparativos: '#A78BFA',
  builds: '#34D399',
  noticias: '#FB923C',
}
const CAT_LABEL: Record<string, string> = {
  guias: 'Guia',
  comparativos: 'Comparativo',
  builds: 'Build',
  noticias: 'Notícia',
}

function formatData(iso: string) {
  return new Date(iso).toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric' })
}

export default function BlogPage() {
  const artigos = getArtigos()
  const slugsDestaque = new Set(getArtigosDestaque().slice(0, 2).map(a => a.slug))
  const itens: ItemBlog[] = artigos.map(a => ({
    slug: a.slug,
    titulo: a.titulo,
    subtitulo: a.subtitulo,
    categoria: a.categoria,
    rotulo: CAT_LABEL[a.categoria],
    cor: CAT_COR[a.categoria] || '#00E5FF',
    data: formatData(a.dataPublicacao),
    tempoLeitura: a.tempoLeitura,
    destaque: slugsDestaque.has(a.slug),
  }))
  // Só categorias que têm artigos viram filtro (hoje "builds" tem 3, "noticias" 1).
  const filtros = (Object.keys(CAT_LABEL) as (keyof typeof CAT_LABEL)[])
    .map(id => ({ id, label: CAT_LABEL[id], total: artigos.filter(a => a.categoria === id).length }))
    .filter(f => f.total > 0)

  return (
    <div className="pb-16">

      {/* HERO */}
      <div className="px-8 pt-8 pb-6" style={{ borderBottom: '1px solid var(--border)' }}>
        <p className="font-mono text-[10px] uppercase tracking-[2px] mb-2" style={{ color: 'var(--accent)' }}>
          // blog besthard
        </p>
        <h1 className="text-3xl font-bold tracking-tight mb-2" style={{ letterSpacing: '-1.5px' }}>
          Guias, comparativos e builds
        </h1>
        <p className="text-sm" style={{ color: 'var(--label)' }}>
          Conteúdo técnico para você montar o setup ideal e não desperdiçar dinheiro.
        </p>
      </div>

      <BlogListagem itens={itens} filtros={filtros} totalGames={getArtigosGames().length} />
    </div>
  )
}
