import Link from 'next/link'

const sites = [
  { name: 'CalculaFacil', url: 'https://calcula.itbooster.com.br' },
  { name: 'PDFRapido', url: 'https://pdf.itbooster.com.br' },
  { name: 'SaudeFacil', url: 'https://saude.itbooster.com.br' },
  { name: 'QRFacil', url: 'https://qr.itbooster.com.br' },
  { name: 'SenhaSegura', url: 'https://senha.itbooster.com.br' },
  { name: 'ConverteFacil', url: 'https://converte.itbooster.com.br' },
  { name: 'TextoFacil', url: 'https://texto.itbooster.com.br' },
  { name: 'DataFacil', url: 'https://data.itbooster.com.br' },
  { name: 'ValidaFacil', url: 'https://valida.itbooster.com.br' },
  { name: 'CoresFacil', url: 'https://cores.itbooster.com.br' },
  { name: 'JogosFacil', url: 'https://jogos.itbooster.com.br' },
  { name: 'DescontoFacil', url: 'https://desconto.itbooster.com.br' },
  { name: 'MapaFacil', url: 'https://mapa.itbooster.com.br' },
  { name: 'TimerFacil', url: 'https://timer.itbooster.com.br' },
  { name: 'CurriculoFacil', url: 'https://curriculo.itbooster.com.br' },
  { name: 'SorteioFacil', url: 'https://sorteio.itbooster.com.br' },
  { name: 'GeradorFacil', url: 'https://gerador.itbooster.com.br' },
  { name: 'NotaFacil', url: 'https://nota.itbooster.com.br' },
  { name: 'ImagemFacil', url: 'https://imagem.itbooster.com.br' },
  { name: 'LegendaFacil', url: 'https://legenda.itbooster.com.br' },
]

export default function Footer() {
  return (
    <footer className="bg-gray-50 border-t border-gray-100 mt-20">
      <div className="max-w-6xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-4 gap-10 text-sm">
        <div>
          <h3 className="font-bold text-gray-900 mb-4 text-base">Ferramentas</h3>
          <ul className="space-y-2 text-gray-500">
            <li><Link href="/cortar-audio" className="hover:text-violet-600 transition-colors">Cortar Audio</Link></li>
            <li><Link href="/converter-audio" className="hover:text-violet-600 transition-colors">Converter Audio</Link></li>
            <li><Link href="/criar-toque" className="hover:text-violet-600 transition-colors">Criar Toque</Link></li>
            <li><Link href="/ajustar-volume" className="hover:text-violet-600 transition-colors">Ajustar Volume</Link></li>
            <li><Link href="/juntar-audios" className="hover:text-violet-600 transition-colors">Juntar Audios</Link></li>
            <li><Link href="/gravar-voz" className="hover:text-violet-600 transition-colors">Gravar Voz</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="font-bold text-gray-900 mb-4 text-base">Institucional</h3>
          <ul className="space-y-2 text-gray-500">
            <li><Link href="/sobre" className="hover:text-violet-600 transition-colors">Sobre</Link></li>
            <li><Link href="/privacidade" className="hover:text-violet-600 transition-colors">Privacidade</Link></li>
            <li><Link href="/termos" className="hover:text-violet-600 transition-colors">Termos de Uso</Link></li>
            <li><Link href="/blog" className="hover:text-violet-600 transition-colors">Blog</Link></li>
          </ul>
        </div>
        <div className="md:col-span-2">
          <h3 className="font-bold text-gray-900 mb-4 text-base">Ferramentas Gratuitas</h3>
          <div className="flex flex-wrap gap-2">
            {sites.map(s => (
              <a key={s.name} href={s.url} target="_blank" rel="noopener noreferrer" className="px-3 py-1.5 bg-white rounded-full text-xs font-medium text-gray-600 border border-gray-200 hover:border-violet-300 hover:text-violet-700 hover:bg-violet-50 transition-all">
                {s.name}
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-gray-100 py-5 text-center text-xs text-gray-400">
        &copy; {new Date().getFullYear()} AudioFacil - Ferramentas de audio online e gratuitas. Feito no Brasil.
      </div>
    </footer>
  )
}
