'use client'

import { useState, useCallback } from 'react'
import Breadcrumbs from '@/components/Breadcrumbs'
import MultiAd from '@/components/MultiAd'

export default function JuntarAudios() {
  const [files, setFiles] = useState<File[]>([])
  const [processing, setProcessing] = useState(false)

  const addFiles = useCallback((newFiles: FileList) => {
    setFiles(prev => [...prev, ...Array.from(newFiles)])
  }, [])

  const removeFile = (index: number) => setFiles(prev => prev.filter((_, i) => i !== index))
  const moveUp = (index: number) => { if (index === 0) return; setFiles(prev => { const n = [...prev]; [n[index - 1], n[index]] = [n[index], n[index - 1]]; return n }) }
  const moveDown = (index: number) => { if (index === files.length - 1) return; setFiles(prev => { const n = [...prev]; [n[index], n[index + 1]] = [n[index + 1], n[index]]; return n }) }

  const handleMerge = useCallback(async () => {
    if (files.length < 2) return
    setProcessing(true)
    try {
      const ctx = new AudioContext()
      const buffers = await Promise.all(files.map(async f => {
        const ab = await f.arrayBuffer()
        return ctx.decodeAudioData(ab)
      }))
      const sampleRate = buffers[0].sampleRate
      const numChannels = Math.max(...buffers.map(b => b.numberOfChannels))
      const totalLength = buffers.reduce((sum, b) => sum + b.length, 0)
      const offlineCtx = new OfflineAudioContext(numChannels, totalLength, sampleRate)
      let offset = 0
      for (const buffer of buffers) {
        const source = offlineCtx.createBufferSource()
        source.buffer = buffer
        source.connect(offlineCtx.destination)
        source.start(offset / sampleRate)
        offset += buffer.length
      }
      const rendered = await offlineCtx.startRendering()
      const wav = audioBufferToWav(rendered)
      const blob = new Blob([wav], { type: 'audio/wav' })
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = 'audios_unidos.wav'
      a.click()
      URL.revokeObjectURL(url)
      ctx.close()
    } catch { alert('Erro ao juntar audios. Verifique se todos os arquivos sao validos.') }
    setProcessing(false)
  }, [files])

  const jsonLd = { '@context': 'https://schema.org', '@type': 'WebApplication', name: 'Juntar Audios Online Gratis', url: 'https://audio.itbooster.com.br/juntar-audios', applicationCategory: 'MultimediaApplication', operatingSystem: 'Web', offers: { '@type': 'Offer', price: '0', priceCurrency: 'BRL' } }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="max-w-2xl mx-auto px-4 py-8">
        <Breadcrumbs items={[{ label: 'Inicio', href: '/' }, { label: 'Juntar Audios' }]} />
        <h1 className="text-3xl font-bold text-center mb-2">Juntar Audios Online Gratis</h1>
        <p className="text-center text-gray-500 mb-8">Una varios arquivos de audio em um so.</p>

        <div className="bg-white rounded-2xl shadow-lg p-6">
          <label className="block border-2 border-dashed border-gray-300 rounded-xl p-8 text-center cursor-pointer hover:border-primary-400 transition-colors mb-4">
            <input type="file" accept="audio/*" multiple className="hidden" onChange={e => e.target.files && addFiles(e.target.files)} />
            <p className="text-lg font-medium text-gray-600">Adicionar arquivos de audio</p>
            <p className="text-sm text-gray-400 mt-1">Selecione multiplos arquivos</p>
          </label>

          {files.length > 0 && (
            <div className="space-y-2 mb-4">
              {files.map((f, i) => (
                <div key={i} className="flex items-center gap-2 bg-gray-50 rounded-lg p-3">
                  <span className="text-sm font-mono text-gray-400 w-6">{i + 1}</span>
                  <span className="flex-1 text-sm text-gray-700 truncate">{f.name}</span>
                  <span className="text-xs text-gray-400">{(f.size / 1024).toFixed(0)} KB</span>
                  <button onClick={() => moveUp(i)} disabled={i === 0} className="text-gray-400 hover:text-gray-600 disabled:opacity-30 text-sm">↑</button>
                  <button onClick={() => moveDown(i)} disabled={i === files.length - 1} className="text-gray-400 hover:text-gray-600 disabled:opacity-30 text-sm">↓</button>
                  <button onClick={() => removeFile(i)} className="text-red-400 hover:text-red-600 text-sm">✕</button>
                </div>
              ))}
            </div>
          )}

          <button onClick={handleMerge} disabled={files.length < 2 || processing} className="w-full py-3 bg-primary-500 text-white rounded-lg font-semibold hover:bg-primary-600 transition-colors disabled:opacity-50">
            {processing ? 'Juntando...' : `Juntar ${files.length} arquivo${files.length !== 1 ? 's' : ''}`}
          </button>
        </div>

        <MultiAd slot="7043148278" />

        <section className="mt-10 prose prose-gray max-w-none">
          <h2 className="text-xl font-bold">Como juntar audios online</h2>
          <p>Adicione dois ou mais arquivos de audio, organize a ordem desejada usando as setas, e clique em juntar. Os audios serao concatenados na ordem listada e voce podera baixar o arquivo resultante em formato WAV.</p>
          <p>Ideal para juntar episodios de podcast, criar compilacoes musicais, unir gravacoes de reunioes ou montar playlists personalizadas. Todo o processamento acontece no seu navegador.</p>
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
