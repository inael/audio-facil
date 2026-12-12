import Breadcrumbs from '@/components/Breadcrumbs'

export const metadata = { title: 'Politica de Privacidade - Audio Facil', description: 'Politica de privacidade do AudioFacil conforme LGPD.', alternates: { canonical: 'https://audio.itbooster.com.br/privacidade' } }

export default function Privacidade() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <Breadcrumbs items={[{ label: 'Inicio', href: '/' }, { label: 'Privacidade' }]} />
      <h1 className="text-3xl font-bold mb-6">Politica de Privacidade</h1>
      <div className="prose prose-gray max-w-none">
        <p><strong>Ultima atualizacao:</strong> 01/12/2026</p>
        <p>O Audio Facil respeita sua privacidade conforme a LGPD (Lei 13.709/2018).</p>
        <h2>1. Dados coletados</h2>
        <p><strong>Nao coletamos dados pessoais.</strong> Todas as ferramentas processam audio localmente no seu navegador. Nenhum arquivo e enviado para nossos servidores.</p>
        <h2>2. Cookies</h2>
        <p>Usamos cookies de terceiros apenas para exibicao de anuncios (Google AdSense) e estatisticas anonimas de uso.</p>
        <h2>3. Anuncios</h2>
        <p>Exibimos anuncios do Google AdSense. O Google pode usar cookies para personalizar anuncios. Consulte a <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">politica de privacidade do Google</a>.</p>
        <h2>4. Compartilhamento</h2>
        <p>Nao vendemos nem compartilhamos dados pessoais com terceiros.</p>
        <h2>5. Seus direitos (LGPD)</h2>
        <p>Como nao coletamos dados pessoais, os direitos da LGPD se aplicam aos cookies de terceiros, controlaveis nas configuracoes do navegador.</p>
        <h2>6. Contato</h2>
        <p>Duvidas: <strong>contato@audio.itbooster.com.br</strong>.</p>
      </div>
    </div>
  )
}
