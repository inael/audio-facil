import Breadcrumbs from '@/components/Breadcrumbs'

export const metadata = { title: 'Termos de Uso - Audio Facil', description: 'Termos de uso do AudioFacil.', alternates: { canonical: 'https://audio.itbooster.com.br/termos' } }

export default function Termos() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <Breadcrumbs items={[{ label: 'Inicio', href: '/' }, { label: 'Termos de Uso' }]} />
      <h1 className="text-3xl font-bold mb-6">Termos de Uso</h1>
      <div className="prose prose-gray max-w-none">
        <p><strong>Ultima atualizacao:</strong> 01/12/2026</p>
        <h2>1. Servico</h2>
        <p>O Audio Facil oferece ferramentas de audio online gratuitas que funcionam no navegador sem cadastro.</p>
        <h2>2. Uso permitido</h2>
        <p>Uso pessoal e comercial sem restricoes. Nao e permitido copiar o codigo-fonte, usar bots/scrapers ou comprometer a seguranca.</p>
        <h2>3. Propriedade intelectual</h2>
        <p>O conteudo do site (textos, design, codigo) e protegido por direitos autorais.</p>
        <h2>4. Isencao de responsabilidade</h2>
        <p>As ferramentas sao fornecidas &quot;como estao&quot;. Nao nos responsabilizamos por perdas decorrentes do uso.</p>
        <h2>5. Anuncios</h2>
        <p>O site exibe anuncios de redes parceiras. Nao somos responsaveis pelo conteudo dos anuncios.</p>
        <h2>6. Legislacao</h2>
        <p>Regidos pela legislacao brasileira. Foro de Sao Paulo, SP.</p>
        <h2>7. Contato</h2>
        <p><strong>contato@audio.itbooster.com.br</strong></p>
      </div>
    </div>
  )
}
