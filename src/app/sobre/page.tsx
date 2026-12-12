import Breadcrumbs from '@/components/Breadcrumbs'

export const metadata = { title: 'Sobre - Audio Facil', description: 'Conheca o AudioFacil: ferramentas de audio online e gratuitas feitas no Brasil.', alternates: { canonical: 'https://audio.itbooster.com.br/sobre' } }

export default function Sobre() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <Breadcrumbs items={[{ label: 'Inicio', href: '/' }, { label: 'Sobre' }]} />
      <h1 className="text-3xl font-bold mb-6">Sobre o Audio Facil</h1>
      <div className="prose prose-gray max-w-none">
        <p>O <strong>Audio Facil</strong> e uma plataforma brasileira de ferramentas de audio online e gratuitas. Nosso objetivo e oferecer as melhores ferramentas de edicao e processamento de audio acessiveis a qualquer pessoa com um navegador web.</p>
        <h2>Como funciona</h2>
        <p>Todas as nossas ferramentas usam tecnologias nativas do navegador (Web Audio API, MediaRecorder API) para processar seus arquivos localmente. Isso significa que seus audios <strong>nunca sao enviados para servidores</strong>. Todo o processamento acontece no seu dispositivo.</p>
        <h2>Nossas ferramentas</h2>
        <ul>
          <li><a href="/cortar-audio"><strong>Cortar Audio</strong></a> - corte trechos com precisao.</li>
          <li><a href="/converter-audio"><strong>Converter Audio</strong></a> - converta entre formatos.</li>
          <li><a href="/criar-toque"><strong>Criar Toque</strong></a> - transforme musicas em toques de celular.</li>
          <li><a href="/ajustar-volume"><strong>Ajustar Volume</strong></a> - aumente ou diminua o volume.</li>
          <li><a href="/juntar-audios"><strong>Juntar Audios</strong></a> - una varios audios em um.</li>
          <li><a href="/gravar-voz"><strong>Gravar Voz</strong></a> - grave do microfone no navegador.</li>
        </ul>
        <h2>Privacidade</h2>
        <p>Nenhum dado pessoal e coletado. Nenhum arquivo e enviado para servidores. Leia nossa <a href="/privacidade">politica de privacidade</a>.</p>
        <h2>Contato</h2>
        <p>Sugestoes ou problemas: <strong>contato@audio.itbooster.com.br</strong>.</p>
      </div>
    </div>
  )
}
