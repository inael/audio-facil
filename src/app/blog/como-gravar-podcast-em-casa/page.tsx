import Breadcrumbs from '@/components/Breadcrumbs'
import MultiAd from '@/components/MultiAd'

export const metadata = { title: 'Como Gravar um Podcast em Casa com Qualidade Profissional - Audio Facil', description: 'Guia completo para produzir podcasts com audio de qualidade usando equipamentos acessiveis e software gratuito.', alternates: { canonical: 'https://audio.itbooster.com.br/blog/como-gravar-podcast-em-casa' } }

export default function Article() {
  const jsonLd = { '@context': 'https://schema.org', '@type': 'Article', headline: 'Como Gravar um Podcast em Casa com Qualidade Profissional', datePublished: '2026-12-02', author: { '@type': 'Organization', name: 'Audio Facil' }, publisher: { '@type': 'Organization', name: 'Audio Facil' } }
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <article className="max-w-3xl mx-auto px-4 py-8">
        <Breadcrumbs items={[{ label: 'Inicio', href: '/' }, { label: 'Blog', href: '/blog' }, { label: 'Gravar Podcast' }]} />
        <h1 className="text-3xl font-bold mb-4">Como Gravar um Podcast em Casa com Qualidade Profissional</h1>
        <time className="text-sm text-gray-400">02/12/2026</time>
        <div className="prose prose-gray max-w-none mt-6">
          <p>Podcasts explodiram nos ultimos anos no Brasil. Segundo dados do Spotify, o pais e o segundo maior mercado de podcasts do mundo. E a barreira de entrada nunca foi tao baixa: com um investimento inicial modesto e as ferramentas certas, voce pode produzir conteudo com qualidade profissional na sua propria casa.</p>

          <h2>Equipamentos essenciais</h2>
          <h3>Microfone</h3>
          <p>O microfone e o investimento mais importante. Existem duas categorias principais:</p>
          <ul>
            <li><strong>Microfones USB:</strong> conectam direto no computador, sem precisar de interface de audio. Ideais para iniciantes. Opcoes populares: Blue Yeti (R$600-800), Fifine K669 (R$150-250), HyperX SoloCast (R$300-400).</li>
            <li><strong>Microfones XLR:</strong> oferecem melhor qualidade mas precisam de interface de audio. Para quem quer investir mais: Shure SM58 (R$600) + interface Focusrite Scarlett Solo (R$700).</li>
          </ul>
          <p>Dica: microfones dinamicos (como o SM58) captam menos ruido ambiente que condensadores. Ideais para ambientes nao tratados acusticamente.</p>

          <h3>Fones de ouvido</h3>
          <p>Use fones fechados (over-ear) durante a gravacao. Eles evitam que o som dos fones vaze para o microfone. Nao precisa gastar muito: qualquer fone fechado acima de R$100 serve.</p>

          <h3>Tratamento acustico basico</h3>
          <p>Voce nao precisa de um estudio. Essas medidas simples melhoram drasticamente a qualidade:</p>
          <ul>
            <li>Grave em um quarto com cama, cortinas e tapetes (absorvem reflexoes).</li>
            <li>Feche portas e janelas durante a gravacao.</li>
            <li>Coloque um cobertor ou edredom sobre uma mesa e grave dentro desse &quot;forte&quot; improvisado (funciona surpreendentemente bem).</li>
            <li>Evite comodos vazios com piso de ceramica e paredes nuas (geram muita reverberacao).</li>
          </ul>

          <h2>Software para gravacao</h2>
          <p>Opcoes gratuitas de excelente qualidade:</p>
          <ul>
            <li><strong>Audacity:</strong> o editor de audio gratuito mais popular. Grava, edita, aplica efeitos. Disponivel para Windows, Mac e Linux.</li>
            <li><strong>GarageBand:</strong> exclusivo para Mac/iOS. Interface intuitiva, otimo para iniciantes.</li>
            <li><strong>AudioFacil:</strong> nosso <a href="/gravar-voz">gravador de voz online</a> funciona direto no navegador, sem instalar nada. Ideal para gravacoes rapidas e episodios solo.</li>
          </ul>

          <h2>Tecnicas de gravacao</h2>
          <ol>
            <li><strong>Distancia do microfone:</strong> mantenha 15-20 cm entre sua boca e o microfone. Muito perto gera &quot;plosivas&quot; (estalos no P e B), muito longe capta ruido ambiente.</li>
            <li><strong>Use pop filter:</strong> aquela tela redonda na frente do microfone. Custa R$20-50 e elimina plosivas. Em emergencia, uma meia esticada sobre um arco de arame funciona.</li>
            <li><strong>Monitore o nivel:</strong> o nivel de gravacao ideal fica entre -12 dB e -6 dB. Se chegar a 0 dB, o audio distorce (clipping).</li>
            <li><strong>Beba agua:</strong> cordas vocais hidratadas produzem som mais limpo. Tenha uma garrafa ao alcance.</li>
            <li><strong>Grave 10 segundos de silencio:</strong> no inicio da gravacao, fique em silencio. Esse trecho sera util para remover ruido de fundo na edicao.</li>
          </ol>

          <h2>Edicao basica</h2>
          <p>Apos gravar, a edicao faz a diferenca entre amador e profissional:</p>
          <ul>
            <li><strong>Corte erros e pausas longas:</strong> nosso <a href="/cortar-audio">cortador de audio online</a> resolve isso rapidamente.</li>
            <li><strong>Normalize o volume:</strong> use o <a href="/ajustar-volume">ajustador de volume</a> para garantir que o audio nao fique muito baixo ou muito alto.</li>
            <li><strong>Adicione intro e outro:</strong> <a href="/juntar-audios">junte os audios</a> da vinheta de abertura, o episodio e a vinheta de encerramento.</li>
            <li><strong>Exporte em MP3:</strong> 128 kbps mono e suficiente para voz. Arquivos menores = upload mais rapido e menos custo de hospedagem.</li>
          </ul>

          <h2>Publicacao</h2>
          <p>Plataformas de hospedagem gratuitas para podcast: Anchor (Spotify for Podcasters), Podbean (plano free), Spreaker. Todas distribuem automaticamente para Spotify, Apple Podcasts, Google Podcasts e demais agregadores.</p>
          <p>O mais importante: comece. A qualidade melhora com a pratica, e o publico perdoa imperfeicoes tecnicas quando o conteudo e bom.</p>
        </div>
        <MultiAd slot="1982393284" />
      
        {/* Ferramentas relacionadas */}
        <div className="mt-8 p-6 bg-primary-50 rounded-xl border border-primary-200">
          <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-3">Explore outras ferramentas gratuitas</h3>
          <div className="flex flex-wrap gap-2">
            <a href="https://legenda-facil.pages.dev" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-gray-200 text-sm text-primary-600 hover:underline transition-colors">
              LegendaFacil <span className="text-gray-400">- Legendas e transcricao</span>
            </a>
            <a href="https://converte.itbooster.com.br" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-gray-200 text-sm text-primary-600 hover:underline transition-colors">
              ConverteFacil <span className="text-gray-400">- Conversor de unidades</span>
            </a>
            <a href="https://pdf.itbooster.com.br" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-gray-200 text-sm text-primary-600 hover:underline transition-colors">
              PDFRapido <span className="text-gray-400">- Ferramentas de PDF</span>
            </a>
          </div>
        </div>
      </article>
    </>
  )
}
