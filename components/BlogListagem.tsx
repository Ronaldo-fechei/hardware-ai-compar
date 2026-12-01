'use client'

import Link from 'next/link'
import { useState } from 'react'
import { corTexto } from '@/lib/tema'

export interface ItemBlog {
  slug: string
  titulo: string
  subtitulo: string
  categoria: string
  rotulo: string
  cor: string
  data: string
  tempoLeitura: number
  destaque: boolean
}

interface Props {
  itens: ItemBlog[]
  /** Chips de filtro: só categorias que têm artigos. */
  filtros: { id: string; label: string; total: number }[]
  /** Quantos artigos da seção Games existem (0 esconde o atalho). */
  totalGames: number
}

/**
 * Lista do blog com filtro por categoria.
 *
 * Todos os artigos vêm no HTML inicial (filtro "Todos"), então o Google e quem
 * está sem JavaScript enxergam a lista completa. O filtro só esconde itens no
 * navegador depois da hidratação.
 */
export function BlogListagem({ itens, filtros, totalGames }: Props) {
  const [filtro, setFiltro] = useState('todos')

  const destaques = itens.filter(a => a.destaque).slice(0, 2)
  const lista =
    filtro === 'todos'
      ? itens.filter(a => !destaques.find(d => d.slug === a.slug))
      : itens.filter(a => a.categoria === filtro)

  return (
    <div className="px-8 pt-6 pb-2">
      {/* FILTROS */}
      <div className="mb-6 flex flex-wrap items-center gap-2" role="group" aria-label="Filtrar artigos por categoria">
        {[{ id: 'todos', label: 'Todos', total: itens.length }, ...filtros].map(f => {
          const ativo = filtro === f.id
          return (
            <button
              key={f.id}
              type="button"
              onClick={() => setFiltro(f.id)}
              aria-pressed={ativo}
              className="rounded-full border px-3 py-[5px] font-mono text-[10px] font-bold uppercase tracking-[1px] transition-colors"
              style={{
                background: ativo ? 'rgba(0,229,255,.12)' : 'var(--surface)',
                borderColor: ativo ? 'var(--accent)' : 'var(--border)',
                color: ativo ? corTexto('#00E5FF') : 'var(--label)',
              }}
            >
              {f.label} <span style={{ color: 'var(--muted)' }}>{f.total}</span>
            </button>
          )
        })}
        {totalGames > 0 && (
          <Link
            href="/blog/games"
            className="rounded-full border px-3 py-[5px] font-mono text-[10px] font-bold uppercase tracking-[1px] transition-colors hover:-translate-y-px"
            style={{ background: 'rgba(123,47,255,.12)', borderColor: 'rgba(123,47,255,.5)', color: corTexto('#A78BFA') }}
          >
            🎮 Games <span style={{ color: 'var(--muted)' }}>{totalGames}</span>
          </Link>
        )}
      </div>

      {/* DESTAQUES (só no filtro "Todos") */}
      {filtro === 'todos' && destaques.length > 0 && (
        <>
          <p className="font-mono text-[9px] uppercase tracking-[2px] mb-4" style={{ color: 'var(--muted)' }}>
            // em destaque
          </p>
          <div className="grid grid-cols-2 gap-4 mb-8">
            {destaques.map(a => (
              <Link
                key={a.slug}
                href={`/blog/${a.slug}`}
                className="group relative overflow-hidden rounded-xl border p-6 transition-all hover:-translate-y-1"
                style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}
              >
                <div className="absolute top-0 left-0 right-0 h-[3px]" style={{ background: a.cor }} />
                <span
                  className="inline-block mb-3 rounded px-2 py-[2px] font-mono text-[9px] font-bold uppercase"
                  style={{ background: a.cor + '18', color: corTexto(a.cor), border: `1px solid ${a.cor}40` }}
                >
                  {a.rotulo}
                </span>
                <h2 className="text-[17px] font-bold mb-2 leading-snug" style={{ letterSpacing: '-0.5px' }}>
                  {a.titulo}
                </h2>
                <p className="text-[12px] mb-4 leading-relaxed" style={{ color: 'var(--label)' }}>
                  {a.subtitulo}
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-[10px]" style={{ color: 'var(--muted)' }}>{a.data}</span>
                    <span className="font-mono text-[10px]" style={{ color: 'var(--muted)' }}>· {a.tempoLeitura} min</span>
                  </div>
                  <span
                    className="text-[12px] font-bold opacity-0 group-hover:opacity-100 transition-opacity"
                    style={{ color: corTexto(a.cor) }}
                  >
                    Ler artigo →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </>
      )}

      {/* LISTA */}
      <p className="font-mono text-[9px] uppercase tracking-[2px] mb-4" style={{ color: 'var(--muted)' }}>
        // {filtro === 'todos' ? 'todos os artigos' : `${lista.length} ${lista.length === 1 ? 'artigo' : 'artigos'}`}
      </p>
      <div className="space-y-3">
        {lista.map(a => (
          <Link
            key={a.slug}
            href={`/blog/${a.slug}`}
            className="group flex items-center gap-5 rounded-xl border px-5 py-4 transition-all hover:-translate-y-px"
            style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}
          >
            <div className="w-1 self-stretch rounded-full flex-shrink-0" style={{ background: a.cor }} />
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <span
                  className="rounded px-[6px] py-[1px] font-mono text-[8px] font-bold uppercase"
                  style={{ background: a.cor + '18', color: corTexto(a.cor) }}
                >
                  {a.rotulo}
                </span>
                <span className="font-mono text-[10px]" style={{ color: 'var(--muted)' }}>
                  {a.data} · {a.tempoLeitura} min
                </span>
              </div>
              <p className="text-[14px] font-bold" style={{ letterSpacing: '-0.3px' }}>{a.titulo}</p>
              <p className="text-[12px] mt-[2px]" style={{ color: 'var(--label)' }}>{a.subtitulo}</p>
            </div>
            <span
              className="text-[12px] font-bold flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity"
              style={{ color: corTexto(a.cor) }}
            >
              Ler →
            </span>
          </Link>
        ))}
      </div>
    </div>
  )
}
