'use client'

import { useState, useCallback } from 'react'
import Breadcrumbs from '@/components/Breadcrumbs'
import MultiAd from '@/components/MultiAd'

export default function CriarToque() {
  const [file, setFile] = useState<File | null>(null)
  const [duration, setDuration] = useState(0)
  const [start, setStart] = useState(0)
  const [ringDuration, setRingDuration] = useState(30)
  const [processing, setProcessing] = useState(false)

  const handleFile = useCallback((f: File) => {
    setFile(f)
    const audio = new Audio(URL.createObjectURL(f))
    audio.addEventListener('loadedmetadata', () => {
      setDuration(audio.duration)
      setStart(0)
      setRingDuration(Math.min(30, audio.duration))
    })
  }, [])

  const handleCreate = useCallback(async () => {
    if (!file) return
    setProcessing(true)
    try {
      const ctx = new AudioContext()
      const buffer = await file.arrayBuffer()
      const decoded = await ctx.decodeAudioData(buffer)
      const startSample = Math.floor(start * decoded.sampleRate)
      const length = Math.floor(ringDuration * decoded.sampleRate)
      const offlineCtx = new OfflineAudioContext(decoded.numberOfChannels, length, decoded.sampleRate)
      const source = offlineCtx.createBufferSource()
      source.buffer = decoded
      source.connect(offlineCtx.destination)
      source.start(0, start, ringDuration)
      const rendered = await offlineCtx.startRendering()
      const wav = audioBufferToWav(rendered)
      const blob = new Blob([wav], { type: 'audio/wav' })
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `toque_${file.name.replace(/\.[^.]+$/, '')}.wav`
      a.click()
      URL.revokeObjectURL(url)
      ctx.close()
    } catch { alert('Erro ao criar toque.') }
    setProcessing(false)
  }, [file, start, ringDuration])

  const fmt = (s: number) => `${Math.floor(s / 60)}:${Math.floor(s % 60).toString().padStart(2, '0')}`

  const jsonLd = { '@context': 'https://schema.org', '@type': 'WebApplication', name: 'Criar Toque de Celular Online Gratis', url: 'https://audio.itbooster.com.br/criar-toque', applicationCategory: 'MultimediaApplication', operatingSystem: 'Web', offers: { '@type': 'Offer', price: '0', priceCurrency: 'BRL' } }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="max-w-2xl mx-auto px-4 py-8">
        <Breadcrumbs items={[{ label: 'Inicio', href: '/' }, { label: 'Criar Toque' }]} />
        <h1 className="text-3xl font-bold text-center mb-2">Criar Toque de Celular Online Gratis</h1>
        <p className="text-center text-gray-500 mb-8">Transforme qualquer musica em toque. Corte ate 30 segundos.</p>

        <div className="bg-white rounded-2xl shadow-lg p-6">
          {!file ? (
            <label className="block border-2 border-dashed border-gray-300 rounded-xl p-12 text-center cursor-pointer hover:border-primary-400 transition-colors">
              <input type="file" accept="audio/*" className="hidden" onChange={e => e.target.files?.[0] && handleFile(e.target.files[0])} />
              <p className="text-3xl mb-2">📱</p>
              <p className="text-lg font-medium text-gray-600">Selecione uma musica</p>
              <p className="text-sm text-gray-400 mt-1">MP3, WAV, OGG, AAC</p>
            </label>
          ) : (
            <>
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-medium text-gray-700 truncate">{file.name}</span>
                <button onClick={() => setFile(null)} className="text-sm text-red-500 hover:underline">Trocar</button>
              </div>
              <audio src={URL.createObjectURL(file)} controls className="w-full mb-4" />
              <div className="space-y-3 mb-4">
                <div>
                  <label className="block text-sm text-gray-600 mb-1">Inicio do trecho: {fmt(start)}</label>
                  <input type="range" min="0" max={Math.max(0, duration - 5)} step="0.5" value={start} onChange={e => setStart(Number(e.target.value))} className="w-full" />
                </div>
                <div>
                  <label className="block text-sm text-gray-600 mb-1">Duracao do toque: {ringDuration}s</label>
                  <input type="range" min="5" max={Math.min(40, duration - start)} step="1" value={ringDuration} onChange={e => setRingDuration(Number(e.target.value))} className="w-full" />
                </div>
              </div>
              <div className="bg-violet-50 rounded-lg p-3 text-sm text-violet-800 mb-4">
                Toque: {fmt(start)} ate {fmt(start + ringDuration)} ({ringDuration}s)
                {ringDuration > 30 && <span className="text-orange-600 ml-2">(toques acima de 30s podem nao funcionar em todos os celulares)</span>}
              </div>
              <button onClick={handleCreate} disabled={processing} className="w-full py-3 bg-primary-500 text-white rounded-lg font-semibold hover:bg-primary-600 transition-colors disabled:opacity-50">
                {processing ? 'Criando...' : 'Criar Toque e Baixar'}
              </button>
            </>
          )}
        </div>

        <MultiAd slot="7043148278" />

        <section className="mt-10 prose prose-gray max-w-none">
          <h2 className="text-xl font-bold">Como criar toque de celular</h2>
          <p>Selecione uma musica, escolha o trecho que deseja usar como toque (recomendado ate 30 segundos) e baixe. O arquivo WAV gerado pode ser transferido para seu celular e definido como toque de chamada.</p>
          <p><strong>No Android:</strong> copie o arquivo para a pasta Ringtones do celular. <strong>No iPhone:</strong> use o iTunes/Finder para converter para .m4r e sincronizar.</p>
        </section>
      </div>
    </>
  )
}

function audioBufferToWav(buffer: AudioBuffer): ArrayBuffer {
  const numCh = buffer.numberOfChannels, sr = buffer.sampleRate, bd = 16, bps = bd / 8, ba = numCh * bps, dl = buffer.length * ba
  const ab = new ArrayBuffer(44 + dl), v = new DataView(ab)
  const ws = (o: number, s: string) => { for (let i = 0; i < s.length; i++) v.setUint8(o + i, s.charCodeAt(i)) }
  ws(0,'RIFF'); v.setUint32(4,36+dl,true); ws(8,'WAVE'); ws(12,'fmt '); v.setUint32(16,16,true); v.setUint16(20,1,true)
  v.setUint16(22,numCh,true); v.setUint32(24,sr,true); v.setUint32(28,sr*ba,true); v.setUint16(32,ba,true); v.setUint16(34,bd,true)
  ws(36,'data'); v.setUint32(40,dl,true)
  const chs = Array.from({length:numCh},(_,i)=>buffer.getChannelData(i))
  let o = 44
  for(let i=0;i<buffer.length;i++) for(let c=0;c<numCh;c++){const s=Math.max(-1,Math.min(1,chs[c][i]));v.setInt16(o,s<0?s*0x8000:s*0x7FFF,true);o+=2}
  return ab
}
