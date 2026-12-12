'use client'

import { useState, useCallback } from 'react'
import Breadcrumbs from '@/components/Breadcrumbs'
import MultiAd from '@/components/MultiAd'

export default function AjustarVolume() {
  const [file, setFile] = useState<File | null>(null)
  const [volume, setVolume] = useState(100)
  const [processing, setProcessing] = useState(false)

  const handleAdjust = useCallback(async () => {
    if (!file) return
    setProcessing(true)
    try {
      const ctx = new AudioContext()
      const buffer = await file.arrayBuffer()
      const decoded = await ctx.decodeAudioData(buffer)
      const offlineCtx = new OfflineAudioContext(decoded.numberOfChannels, decoded.length, decoded.sampleRate)
      const source = offlineCtx.createBufferSource()
      const gain = offlineCtx.createGain()
      source.buffer = decoded
      gain.gain.value = volume / 100
      source.connect(gain)
      gain.connect(offlineCtx.destination)
      source.start()
      const rendered = await offlineCtx.startRendering()
      const wav = audioBufferToWav(rendered)
      const blob = new Blob([wav], { type: 'audio/wav' })
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `${file.name.replace(/\.[^.]+$/, '')}_volume${volume}.wav`
      a.click()
      URL.revokeObjectURL(url)
      ctx.close()
    } catch { alert('Erro ao ajustar volume.') }
    setProcessing(false)
  }, [file, volume])

  const jsonLd = { '@context': 'https://schema.org', '@type': 'WebApplication', name: 'Ajustar Volume de Audio Online', url: 'https://audio.itbooster.com.br/ajustar-volume', applicationCategory: 'MultimediaApplication', operatingSystem: 'Web', offers: { '@type': 'Offer', price: '0', priceCurrency: 'BRL' } }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="max-w-2xl mx-auto px-4 py-8">
        <Breadcrumbs items={[{ label: 'Inicio', href: '/' }, { label: 'Ajustar Volume' }]} />
        <h1 className="text-3xl font-bold text-center mb-2">Ajustar Volume de Audio Online</h1>
        <p className="text-center text-gray-500 mb-8">Aumente ou diminua o volume de qualquer audio.</p>

        <div className="bg-white rounded-2xl shadow-lg p-6">
          <label className="block border-2 border-dashed border-gray-300 rounded-xl p-8 text-center cursor-pointer hover:border-primary-400 transition-colors mb-4">
            <input type="file" accept="audio/*" className="hidden" onChange={e => e.target.files?.[0] && setFile(e.target.files[0])} />
            {file ? <p className="font-medium text-gray-700">{file.name}</p> : <p className="text-gray-500">Selecione um arquivo de audio</p>}
          </label>

          {file && <audio src={URL.createObjectURL(file)} controls className="w-full mb-4" />}

          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">Volume: {volume}%</label>
            <input type="range" min="10" max="300" step="5" value={volume} onChange={e => setVolume(Number(e.target.value))} className="w-full" />
            <div className="flex justify-between text-xs text-gray-400 mt-1">
              <span>10%</span>
              <span className={volume === 100 ? 'font-bold text-primary-600' : ''}>100% (original)</span>
              <span>300%</span>
            </div>
          </div>

          <div className="flex gap-2 mb-4">
            {[50, 75, 100, 150, 200].map(v => (
              <button key={v} onClick={() => setVolume(v)} className={`flex-1 py-2 rounded-lg text-sm font-medium transition-colors ${volume === v ? 'bg-primary-500 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>
                {v}%
              </button>
            ))}
          </div>

          <button onClick={handleAdjust} disabled={!file || processing} className="w-full py-3 bg-primary-500 text-white rounded-lg font-semibold hover:bg-primary-600 transition-colors disabled:opacity-50">
            {processing ? 'Processando...' : 'Ajustar e Baixar'}
          </button>
        </div>

        <MultiAd slot="1982393284" />

        <section className="mt-10 prose prose-gray max-w-none">
          <h2 className="text-xl font-bold">Como ajustar o volume de um audio</h2>
          <p>Selecione o arquivo, arraste o controle para o volume desejado e baixe. Voce pode aumentar ate 300% do volume original ou reduzir ate 10%. O processamento usa Web Audio API e acontece no seu navegador.</p>
          <p>Cuidado ao aumentar muito o volume: acima de 200% pode ocorrer distorcao (clipping). Para audios muito baixos, tente aumentar gradualmente ate encontrar o nivel ideal.</p>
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
