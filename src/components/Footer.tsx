import Link from 'next/link'

const sites = [
  { name: 'SenhaSegura', url: 'https://senha.itbooster.com.br' },
  { name: 'CalculaFacil', url: 'https://calcula.itbooster.com.br' },
  { name: 'ConverteFacil', url: 'https://converte.itbooster.com.br' },
  { name: 'CoresFacil', url: 'https://cores.itbooster.com.br' },
  { name: 'CurriculoFacil', url: 'https://curriculo.itbooster.com.br' },
  { name: 'DataFacil', url: 'https://data.itbooster.com.br' },
  { name: 'DescontoFacil', url: 'https://desconto.itbooster.com.br' },
  { name: 'GeradorFacil', url: 'https://gerador.itbooster.com.br' },
  { name: 'ImagemFacil', url: 'https://imagem.itbooster.com.br' },
  { name: 'JogosFacil', url: 'https://jogos.itbooster.com.br' },
  { name: 'LegendaFacil', url: 'https://legenda.itbooster.com.br' },
  { name: 'MapaFacil', url: 'https://mapa.itbooster.com.br' },
  { name: 'NotaFacil', url: 'https://nota.itbooster.com.br' },
  { name: 'PDFRapido', url: 'https://pdf.itbooster.com.br' },
  { name: 'QRFacil', url: 'https://qr.itbooster.com.br' },
  { name: 'SaudeFacil', url: 'https://saude.itbooster.com.br' },
  { name: 'SorteioFacil', url: 'https://sorteio.itbooster.com.br' },
  { name: 'TextoFacil', url: 'https://texto.itbooster.com.br' },
  { name: 'TimerFacil', url: 'https://timer.itbooster.com.br' },
  { name: 'ValidaFacil', url: 'https://valida.itbooster.com.br' },
]

export default function Footer() {
  return (
    <footer className="bg-gray-50 border-t border-gray-100 mt-20">
      <div className="max-w-6xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-4 gap-10 text-sm">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-rose-500 to-pink-600 flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>
              </svg>
            </div>
            <span className="font-bold text-gray-900">AudioFacil</span>
          </div>
          <p className="text-gray-500 leading-relaxed">Ferramentas de audio online e gratuitas. Corte, converta, grave e edite audios direto no navegador.</p>
        </div>
        <div>
          <h3 className="font-bold text-gray-900 mb-4 text-base">Ferramentas</h3>
          <ul className="space-y-2 text-gray-500">
            <li><Link href="/cortar-audio" className="hover:text-rose-600 transition-colors">Cortar Audio</Link></li>
            <li><Link href="/converter-audio" className="hover:text-rose-600 transition-colors">Converter Audio</Link></li>
            <li><Link href="/criar-toque" className="hover:text-rose-600 transition-colors">Criar Toque</Link></li>
            <li><Link href="/ajustar-volume" className="hover:text-rose-600 transition-colors">Ajustar Volume</Link></li>
            <li><Link href="/juntar-audios" className="hover:text-rose-600 transition-colors">Juntar Audios</Link></li>
            <li><Link href="/gravar-voz" className="hover:text-rose-600 transition-colors">Gravar Voz</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="font-bold text-gray-900 mb-4 text-base">Institucional</h3>
          <ul className="space-y-2 text-gray-500">
            <li><Link href="/sobre" className="hover:text-rose-600 transition-colors">Sobre</Link></li>
            <li><Link href="/privacidade" className="hover:text-rose-600 transition-colors">Privacidade</Link></li>
            <li><Link href="/termos" className="hover:text-rose-600 transition-colors">Termos de Uso</Link></li>
            <li><Link href="/blog" className="hover:text-rose-600 transition-colors">Blog</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="font-bold text-gray-900 mb-4 text-base">Mais ferramentas</h3>
          <div className="flex flex-wrap gap-2">
            {sites.map(s => (
              <a key={s.name} href={s.url} target="_blank" rel="noopener noreferrer" className="bg-gray-100 text-gray-600 rounded-full px-3 py-1 text-xs font-medium hover:bg-rose-50 hover:text-rose-600 transition-all">
                {s.name}
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-gray-100 py-5 text-center text-xs text-gray-400">
        &copy; {new Date().getFullYear()} AudioFacil &middot; Feito no Brasil por{' '}
        <a href="https://itbooster.com.br" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-rose-600 transition-colors">IT Booster</a>
      </div>
    </footer>
  )
}
