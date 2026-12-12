import Link from 'next/link'
import Breadcrumbs from '@/components/Breadcrumbs'
import MultiAd from '@/components/MultiAd'

export const metadata = {
  title: 'Blog - Audio Facil | Dicas de Edicao de Audio e Producao',
  description: 'Artigos sobre edicao de audio, gravacao, formatos de som, producao de podcasts e ferramentas online gratuitas.',
  alternates: { canonical: 'https://audio.itbooster.com.br/blog' },
}

const articles = [
  { slug: 'formatos-de-audio-qual-escolher', title: 'MP3, WAV, OGG, AAC: Qual Formato de Audio Escolher?', excerpt: 'Entenda as diferencas entre os principais formatos de audio e saiba qual usar em cada situacao.', date: '2026-12-05' },
  { slug: 'como-gravar-podcast-em-casa', title: 'Como Gravar um Podcast em Casa com Qualidade Profissional', excerpt: 'Equipamentos, software e tecnicas para produzir podcasts com audio de alta qualidade gastando pouco.', date: '2026-12-02' },
  { slug: 'criar-toque-celular-passo-a-passo', title: 'Como Criar Toque de Celular: Passo a Passo para Android e iPhone', excerpt: 'Guia completo para transformar qualquer musica em toque personalizado no seu celular.', date: '2026-11-29' },
  { slug: 'web-audio-api-como-funciona', title: 'Web Audio API: Como Funciona a Edicao de Audio no Navegador', excerpt: 'Entenda a tecnologia por tras das ferramentas de audio online e como elas processam som sem servidores.', date: '2026-11-26' },
  { slug: 'dicas-gravacao-voz-narracoes', title: '7 Dicas para Gravar Voz e Narracoes com Qualidade', excerpt: 'Tecnicas praticas para melhorar a qualidade das suas gravacoes de voz, narracoes e locucoes.', date: '2026-11-23' },
]

export default function Blog() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <Breadcrumbs items={[{ label: 'Inicio', href: '/' }, { label: 'Blog' }]} />
      <h1 className="text-3xl font-bold mb-2">Blog Audio Facil</h1>
      <p className="text-gray-500 mb-8">Dicas de edicao de audio, gravacao e producao com ferramentas online.</p>
      <div className="space-y-6">
        {articles.map(a => (
          <article key={a.slug} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow">
            <time className="text-sm text-gray-400">{new Date(a.date).toLocaleDateString('pt-BR')}</time>
            <h2 className="text-xl font-bold mt-1 mb-2">
              <Link href={`/blog/${a.slug}`} className="text-gray-900 hover:text-primary-600 transition-colors">{a.title}</Link>
            </h2>
            <p className="text-gray-600 mb-3">{a.excerpt}</p>
            <Link href={`/blog/${a.slug}`} className="text-primary-600 font-medium text-sm hover:underline">Ler mais →</Link>
          </article>
        ))}
      </div>
      <MultiAd slot="1982393284" />
    </div>
  )
}
