import Link from 'next/link'

const sites = [
  { name: 'CalculaFacil', url: 'https://calcula-facil-ckd.pages.dev' },
  { name: 'PDFRapido', url: 'https://pdf-rapido.pages.dev' },
  { name: 'SaudeFacil', url: 'https://saude-facil.pages.dev' },
  { name: 'QRFacil', url: 'https://qr-facil-4qf.pages.dev' },
  { name: 'SenhaSegura', url: 'https://senha-segura.pages.dev' },
  { name: 'ConverteFacil', url: 'https://converte-facil-cso.pages.dev' },
  { name: 'TextoFacil', url: 'https://texto-facil-9h3.pages.dev' },
  { name: 'DataFacil', url: 'https://data-facil.pages.dev' },
  { name: 'ValidaFacil', url: 'https://valida-facil.pages.dev' },
  { name: 'CoresFacil', url: 'https://cores-facil.pages.dev' },
  { name: 'JogosFacil', url: 'https://jogos-facil.pages.dev' },
  { name: 'DescontoFacil', url: 'https://desconto-facil.pages.dev' },
  { name: 'MapaFacil', url: 'https://mapa-facil-bym.pages.dev' },
  { name: 'TimerFacil', url: 'https://timer-facil.pages.dev' },
  { name: 'CurriculoFacil', url: 'https://curriculo-facil-36r.pages.dev' },
  { name: 'SorteioFacil', url: 'https://sorteio-facil.pages.dev' },
  { name: 'GeradorFacil', url: 'https://gerador-facil.pages.dev' },
  { name: 'NotaFacil', url: 'https://nota-facil-6q5.pages.dev' },
  { name: 'ImagemFacil', url: 'https://imagem-facil.pages.dev' },
  { name: 'LegendaFacil', url: 'https://legenda-facil-kp2vwf7lg-inaels-projects-f2dcb9b7.vercel.app' },
]

export default function Footer() {
  return (
    <footer className="bg-gray-50 border-t border-gray-200 mt-16">
      <div className="max-w-6xl mx-auto px-4 py-10 grid grid-cols-1 md:grid-cols-4 gap-8 text-sm">
        <div>
          <h3 className="font-bold text-gray-900 mb-3">Ferramentas</h3>
          <ul className="space-y-1 text-gray-600">
            <li><Link href="/cortar-audio" className="hover:text-primary-600">Cortar Audio</Link></li>
            <li><Link href="/converter-audio" className="hover:text-primary-600">Converter Audio</Link></li>
            <li><Link href="/criar-toque" className="hover:text-primary-600">Criar Toque</Link></li>
            <li><Link href="/ajustar-volume" className="hover:text-primary-600">Ajustar Volume</Link></li>
            <li><Link href="/juntar-audios" className="hover:text-primary-600">Juntar Audios</Link></li>
            <li><Link href="/gravar-voz" className="hover:text-primary-600">Gravar Voz</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="font-bold text-gray-900 mb-3">Institucional</h3>
          <ul className="space-y-1 text-gray-600">
            <li><Link href="/sobre" className="hover:text-primary-600">Sobre</Link></li>
            <li><Link href="/privacidade" className="hover:text-primary-600">Privacidade</Link></li>
            <li><Link href="/termos" className="hover:text-primary-600">Termos de Uso</Link></li>
            <li><Link href="/blog" className="hover:text-primary-600">Blog</Link></li>
          </ul>
        </div>
        <div className="md:col-span-2">
          <h3 className="font-bold text-gray-900 mb-3">Nossos Sites</h3>
          <div className="flex flex-wrap gap-2">
            {sites.map(s => (
              <a key={s.name} href={s.url} target="_blank" rel="noopener noreferrer" className="px-2 py-1 bg-gray-200 rounded text-xs text-gray-600 hover:bg-primary-100 hover:text-primary-700 transition-colors">{s.name}</a>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-gray-200 py-4 text-center text-xs text-gray-400">
        &copy; {new Date().getFullYear()} AudioFacil - Ferramentas de audio online e gratuitas. Feito no Brasil.
      </div>
    </footer>
  )
}
