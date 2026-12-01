import Link from 'next/link'
import type { Metadata } from 'next'
import { getArtigosGames, MIN_ARTIGOS_GAMES_INDEXAR, SUBCATEGORIAS_GAMES } from '@/lib/blog-data'
import { SITE_URL } from '@/lib/site'
import { corTexto } from '@/lib/tema'

const COR = '#A78BFA'

// Enquanto a seção tiver poucos artigos, a página fica fora do índice do Google
// (e do sitemap): uma listagem com 1 ou 2 itens é "conteúdo fino". Ela segue
// acessível por link. Ao chegar em MIN_ARTIGOS_GAMES_INDEXAR, passa a indexar
// sozinha, sem nova alteração de código.
export function generateMetadata(): Metadata {
  const indexar = getArtigosGames().length >= MIN_ARTIGOS_GAMES_INDEXAR
  return {
    title: 'Games — Notícias e Análises para Quem Joga no PC | BestHard',
    description:
      'Notícias, lançamentos e requisitos de jogos de PC e consoles, sempre com foco em hardware: o que roda no seu computador e o que muda na hora de comprar peças.',
    alternates: { canonical: `${SITE_URL}/blog/games` },
    robots: indexar ? { index: true, follow: true } : { index: false, follow: true },
  }
}

function formatData(iso: string) {
  return new Date(iso).toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric' })
}

export default function GamesPage() {
  const artigos = getArtigosGames()

  return (
    <div className="pb-16">
      {/* HERO */}
      <div className="px-8 pt-8 pb-6" style={{ borderBottom: '1px solid var(--border)' }}>
        <p className="font-mono text-[10px] uppercase tracking-[2px] mb-2" style={{ color: 'var(--accent)' }}>
          <Link href="/blog" className="hover:underline">// blog</Link> / games
        </p>
        <h1 className="text-3xl font-bold tracking-tight mb-2" style={{ letterSpacing: '-1.5px' }}>
          Games
        </h1>
        <p className="text-sm" style={{ color: 'var(--label)' }}>
          Notícias, lançamentos e requisitos, sempre com o olhar de hardware: o que roda no seu PC e o que vale ou não trocar.
        </p>
      </div>

      <div className="px-8 pt-6 pb-2">
        <p className="font-mono text-[9px] uppercase tracking-[2px] mb-4" style={{ color: 'var(--muted)' }}>
          // {artigos.length} {artigos.length === 1 ? 'artigo' : 'artigos'}
        </p>

        {artigos.length === 0 ? (
          <p className="text-sm" style={{ color: 'var(--label)' }}>
            Ainda não há artigos nesta seção. <Link href="/blog" className="underline">Volte ao blog</Link>.
          </p>
        ) : (
          <div className="space-y-3">
            {artigos.map(a => (
              <Link
                key={a.slug}
                href={`/blog/${a.slug}`}
                className="group flex items-center gap-5 rounded-xl border px-5 py-4 transition-all hover:-translate-y-px"
                style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}
              >
                <div className="w-1 self-stretch rounded-full flex-shrink-0" style={{ background: COR }} />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span
                      className="rounded px-[6px] py-[1px] font-mono text-[8px] font-bold uppercase"
                      style={{ background: COR + '18', color: corTexto(COR) }}
                    >
                      {a.subcategoria ? SUBCATEGORIAS_GAMES[a.subcategoria] : 'Games'}
                    </span>
                    <span className="font-mono text-[10px]" style={{ color: 'var(--muted)' }}>
                      {formatData(a.dataPublicacao)} · {a.tempoLeitura} min
                    </span>
                  </div>
                  <p className="text-[14px] font-bold" style={{ letterSpacing: '-0.3px' }}>{a.titulo}</p>
                  <p className="text-[12px] mt-[2px]" style={{ color: 'var(--label)' }}>{a.subtitulo}</p>
                </div>
                <span
                  className="text-[12px] font-bold flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity"
                  style={{ color: corTexto(COR) }}
                >
                  Ler →
                </span>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
