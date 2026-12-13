import Link from 'next/link'
import MultiAd from '@/components/MultiAd'

const features = [
  { title: 'Processamento Local', desc: 'Seus arquivos nunca saem do seu dispositivo. Tudo e processado no navegador com Web Audio API.', icon: (<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-rose-600"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>) },
  { title: '100% Gratuito', desc: 'Sem cadastro, sem pagamento, sem limites. Todas as ferramentas sao gratuitas para sempre.', icon: (<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-rose-600"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>) },
  { title: 'Sem Instalacao', desc: 'Funciona direto no navegador. Nao precisa baixar nenhum programa. Compativel com celular e PC.', icon: (<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-rose-600"><rect x="5" y="2" width="14" height="20" rx="2" ry="2"/><line x1="12" y1="18" x2="12.01" y2="18"/></svg>) },
]

const tools = [
  { name: 'Cortar Audio', desc: 'Corte trechos de musicas e audios direto no navegador. Selecione inicio e fim com precisao.', href: '/cortar-audio', icon: (<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><line x1="20" y1="4" x2="8.12" y2="15.88"/><line x1="14.47" y1="14.48" x2="20" y2="20"/><line x1="8.12" y1="8.12" x2="12" y2="12"/></svg>) },
  { name: 'Converter Audio', desc: 'Converta entre MP3, WAV, OGG, AAC e outros formatos de audio sem instalar nada.', href: '/converter-audio', icon: (<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="1 4 1 10 7 10"/><polyline points="23 20 23 14 17 14"/><path d="M20.49 9A9 9 0 0 0 5.64 5.64L1 10m22 4l-4.64 4.36A9 9 0 0 1 3.51 15"/></svg>) },
  { name: 'Criar Toque', desc: 'Transforme qualquer musica em toque de celular. Corte no tamanho certo (30s) e baixe.', href: '/criar-toque', icon: (<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="5" y="2" width="14" height="20" rx="2" ry="2"/><line x1="12" y1="18" x2="12.01" y2="18"/></svg>) },
  { name: 'Ajustar Volume', desc: 'Aumente ou diminua o volume de audios. Normalize audios muito baixos ou muito altos.', href: '/ajustar-volume', icon: (<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>) },
  { name: 'Juntar Audios', desc: 'Una varios arquivos de audio em um so. Ideal para podcasts, compilacoes e playlists.', href: '/juntar-audios', icon: (<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>) },
  { name: 'Gravar Voz', desc: 'Grave audio do microfone direto no navegador. Baixe em MP3 ou WAV. Sem instalar nada.', href: '/gravar-voz', icon: (<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/><line x1="8" y1="23" x2="16" y2="23"/></svg>) },
]

const faqs = [
  { q: 'O AudioFacil e realmente gratis?', a: 'Sim! Todas as ferramentas sao 100% gratuitas. Nao exigimos cadastro, email ou pagamento. O site e mantido por anuncios.' },
  { q: 'Meus arquivos ficam seguros?', a: 'Absolutamente. Todo o processamento acontece no seu proprio navegador. Seus arquivos nunca sao enviados para servidores. Nada e armazenado.' },
  { q: 'Quais formatos de audio sao suportados?', a: 'Suportamos os formatos mais comuns: MP3, WAV, OGG, AAC, FLAC e WebM. A disponibilidade depende do seu navegador.' },
  { q: 'Funciona no celular?', a: 'Sim! Todas as ferramentas funcionam em smartphones e tablets. Basta abrir no navegador do celular.' },
  { q: 'Preciso instalar algum programa?', a: 'Nao. Tudo funciona direto no navegador usando tecnologias modernas como Web Audio API e MediaRecorder.' },
]

const steps = [
  { num: '01', title: 'Escolha a ferramenta', desc: 'Selecione entre cortar, converter, gravar, ajustar volume ou juntar audios.' },
  { num: '02', title: 'Carregue seu audio', desc: 'Arraste ou selecione o arquivo. Tudo e processado localmente no seu navegador.' },
  { num: '03', title: 'Baixe o resultado', desc: 'Pronto! Baixe o audio editado no formato que preferir. Sem marca d\'agua.' },
]

export default function Home() {
  const webAppJsonLd = { '@context': 'https://schema.org', '@type': 'WebApplication', name: 'Audio Facil', url: 'https://audio.itbooster.com.br', applicationCategory: 'MultimediaApplication', operatingSystem: 'Web', offers: { '@type': 'Offer', price: '0', priceCurrency: 'BRL' }, aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.8', ratingCount: '320' } }
  const faqJsonLd = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />

      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-rose-50 via-white to-pink-50/50 py-20 lg:py-28">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(225,29,72,0.08),transparent)]" />
        <div className="relative max-w-4xl mx-auto px-4 text-center animate-fade-in">
          <div className="inline-flex items-center gap-2 rounded-full bg-rose-50 border border-rose-100 px-4 py-1.5 text-xs font-semibold text-rose-700 mb-6">
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>
            100% Gratuito &middot; Sem Cadastro &middot; No Navegador
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-gray-900 mb-6">
            Ferramentas de Audio
            <br />
            <span className="text-gradient">Online e Gratis</span>
          </h1>
          <p className="text-lg lg:text-xl text-gray-600 mb-10 max-w-2xl mx-auto leading-relaxed">
            Corte, converta, grave e edite audios direto no navegador. Seus arquivos nunca saem do seu dispositivo.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/cortar-audio" className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl bg-gradient-to-r from-rose-500 to-pink-600 text-white font-semibold shadow-lg shadow-rose-500/25 hover:shadow-xl hover:shadow-rose-500/30 hover:-translate-y-0.5 transition-all">
              Comecar agora
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
            </Link>
            <Link href="#ferramentas" className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl bg-white border border-gray-200 text-gray-700 font-semibold hover:border-gray-300 hover:bg-gray-50 transition-all">
              Ver ferramentas
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map(f => (
            <div key={f.title} className="text-center">
              <div className="w-12 h-12 rounded-xl bg-rose-50 border border-rose-100 flex items-center justify-center mx-auto mb-4">
                {f.icon}
              </div>
              <h3 className="font-bold text-gray-900 mb-2">{f.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <MultiAd slot="1982393284" />

      {/* Tools Grid */}
      <section id="ferramentas" className="max-w-6xl mx-auto px-4 py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-extrabold text-gray-900 mb-3">Todas as Ferramentas</h2>
          <p className="text-gray-600 max-w-xl mx-auto">Escolha a ferramenta que precisa. Tudo funciona direto no navegador, sem instalar nada.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tools.map(t => (
            <Link key={t.href} href={t.href} className="group bg-white rounded-2xl shadow-sm border border-gray-100 p-6 card-hover hover:border-rose-200">
              <div className="w-12 h-12 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center mb-4 group-hover:bg-rose-100 transition-colors">
                {t.icon}
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-rose-700 transition-colors">{t.name}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{t.desc}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-extrabold text-gray-900 mb-3">Como Funciona</h2>
            <p className="text-gray-600">Tres passos simples para editar seu audio</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {steps.map(s => (
              <div key={s.num} className="text-center">
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br from-rose-500 to-pink-600 text-white font-bold text-lg mb-4 shadow-lg shadow-rose-500/20">
                  {s.num}
                </div>
                <h3 className="font-bold text-gray-900 mb-2">{s.title}</h3>
                <p className="text-sm text-gray-500">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-3xl mx-auto px-4 py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-extrabold text-gray-900 mb-3">Perguntas Frequentes</h2>
          <p className="text-gray-600">Tire suas duvidas sobre o AudioFacil</p>
        </div>
        <div className="space-y-3">
          {faqs.map((f, i) => (
            <details key={i} className="group bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
              <summary className="font-semibold text-gray-900 cursor-pointer list-none flex justify-between items-center p-5 hover:bg-gray-50 transition-colors">
                {f.q}
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-400 group-open:rotate-180 transition-transform flex-shrink-0 ml-4"><polyline points="6 9 12 15 18 9"/></svg>
              </summary>
              <p className="px-5 pb-5 text-gray-600 text-sm leading-relaxed">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden bg-gradient-to-r from-rose-500 to-pink-600 py-16">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_120%,rgba(255,255,255,0.15),transparent)]" />
        <div className="relative max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-extrabold text-white mb-4">Pronto para editar seu audio?</h2>
          <p className="text-rose-100 mb-8 text-lg">Comece agora mesmo. E gratis, rapido e funciona em qualquer dispositivo.</p>
          <Link href="/cortar-audio" className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-white text-rose-700 font-semibold shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all">
            Comecar agora
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
          </Link>
        </div>
      </section>

      {/* About */}
      <section className="max-w-3xl mx-auto px-4 py-16">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Sobre o AudioFacil</h2>
        <p className="text-gray-600 leading-relaxed">O AudioFacil e uma plataforma brasileira de ferramentas de audio online. Todas as ferramentas usam tecnologias nativas do navegador (Web Audio API, MediaRecorder API, AudioContext) para processar seus arquivos localmente, sem enviar nada para servidores. E 100% gratuito, sem cadastro e funciona em qualquer dispositivo com navegador moderno.</p>
      </section>
    </>
  )
}
