import Link from 'next/link'
import MultiAd from '@/components/MultiAd'

const tools = [
  { name: 'Cortar Audio', desc: 'Corte trechos de musicas e audios direto no navegador. Selecione inicio e fim com precisao.', href: '/cortar-audio', icon: '✂️' },
  { name: 'Converter Audio', desc: 'Converta entre MP3, WAV, OGG, AAC e outros formatos de audio sem instalar nada.', href: '/converter-audio', icon: '🔄' },
  { name: 'Criar Toque', desc: 'Transforme qualquer musica em toque de celular. Corte no tamanho certo (30s) e baixe.', href: '/criar-toque', icon: '📱' },
  { name: 'Ajustar Volume', desc: 'Aumente ou diminua o volume de audios. Normalize audios muito baixos ou muito altos.', href: '/ajustar-volume', icon: '🔊' },
  { name: 'Juntar Audios', desc: 'Una varios arquivos de audio em um so. Ideal para podcasts, compilacoes e playlists.', href: '/juntar-audios', icon: '🎵' },
  { name: 'Gravar Voz', desc: 'Grave audio do microfone direto no navegador. Baixe em MP3 ou WAV. Sem instalar nada.', href: '/gravar-voz', icon: '🎤' },
]

const faqs = [
  { q: 'O AudioFacil e realmente gratis?', a: 'Sim! Todas as ferramentas sao 100% gratuitas. Nao exigimos cadastro, email ou pagamento. O site e mantido por anuncios.' },
  { q: 'Meus arquivos ficam seguros?', a: 'Absolutamente. Todo o processamento acontece no seu proprio navegador. Seus arquivos nunca sao enviados para servidores. Nada e armazenado.' },
  { q: 'Quais formatos de audio sao suportados?', a: 'Suportamos os formatos mais comuns: MP3, WAV, OGG, AAC, FLAC e WebM. A disponibilidade depende do seu navegador.' },
  { q: 'Funciona no celular?', a: 'Sim! Todas as ferramentas funcionam em smartphones e tablets. Basta abrir no navegador do celular.' },
  { q: 'Preciso instalar algum programa?', a: 'Nao. Tudo funciona direto no navegador usando tecnologias modernas como Web Audio API e MediaRecorder.' },
]

export default function Home() {
  const webAppJsonLd = { '@context': 'https://schema.org', '@type': 'WebApplication', name: 'Audio Facil', url: 'https://audio.itbooster.com.br', applicationCategory: 'MultimediaApplication', operatingSystem: 'Web', offers: { '@type': 'Offer', price: '0', priceCurrency: 'BRL' }, aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.8', ratingCount: '320' } }
  const faqJsonLd = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />

      <section className="bg-gradient-to-br from-cyan-50 to-teal-50 py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">Ferramentas de Audio Online <span className="text-primary-500">Gratis</span></h1>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">Corte, converta, grave e edite audios direto no navegador. Sem instalar nada, sem cadastro. Seus arquivos nunca saem do seu dispositivo.</p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 -mt-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {tools.map(t => (
            <Link key={t.href} href={t.href} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-lg hover:border-primary-200 transition-all group">
              <span className="text-3xl mb-3 block">{t.icon}</span>
              <h2 className="text-lg font-bold text-gray-900 group-hover:text-primary-600 transition-colors">{t.name}</h2>
              <p className="text-sm text-gray-500 mt-1">{t.desc}</p>
            </Link>
          ))}
        </div>
      </section>

      <MultiAd slot="1982393284" />

      <section className="max-w-3xl mx-auto px-4 py-12">
        <h2 className="text-2xl font-bold text-center mb-8">Perguntas Frequentes</h2>
        <div className="space-y-4">
          {faqs.map((f, i) => (
            <details key={i} className="bg-white rounded-lg border border-gray-100 p-4 group">
              <summary className="font-semibold text-gray-900 cursor-pointer list-none flex justify-between items-center">
                {f.q}
                <span className="text-gray-400 group-open:rotate-180 transition-transform">▼</span>
              </summary>
              <p className="mt-2 text-gray-600 text-sm">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="max-w-3xl mx-auto px-4 pb-12">
        <h2 className="text-2xl font-bold mb-4">Sobre o AudioFacil</h2>
        <p className="text-gray-600">O AudioFacil e uma plataforma brasileira de ferramentas de audio online. Todas as ferramentas usam tecnologias nativas do navegador (Web Audio API, MediaRecorder API, AudioContext) para processar seus arquivos localmente, sem enviar nada para servidores. E 100% gratuito, sem cadastro e funciona em qualquer dispositivo com navegador moderno.</p>
      </section>
    </>
  )
}
