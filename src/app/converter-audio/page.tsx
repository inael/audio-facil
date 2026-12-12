'use client'

import { useState, useCallback } from 'react'
import Breadcrumbs from '@/components/Breadcrumbs'
import MultiAd from '@/components/MultiAd'

const FORMATS = [
  { value: 'audio/wav', label: 'WAV', ext: 'wav' },
  { value: 'audio/webm', label: 'WebM', ext: 'webm' },
  { value: 'audio/ogg', label: 'OGG', ext: 'ogg' },
]

export default function ConverterAudio() {
  const [file, setFile] = useState<File | null>(null)
  const [format, setFormat] = useState(FORMATS[0])
  const [processing, setProcessing] = useState(false)

  const handleConvert = useCallback(async () => {
    if (!file) return
    setProcessing(true)
    try {
      const ctx = new AudioContext()
      const buffer = await file.arrayBuffer()
      const decoded = await ctx.decodeAudioData(buffer)

      if (format.value === 'audio/wav') {
        const wav = audioBufferToWav(decoded)
        download(new Blob([wav], { type: 'audio/wav' }), format.ext)
      } else {
        const dest = ctx.createMediaStreamDestination()
        const source = ctx.createBufferSource()
        source.buffer = decoded
        source.connect(dest)
        const recorder = new MediaRecorder(dest.stream, { mimeType: format.value })
        const chunks: Blob[] = []
        recorder.ondataavailable = e => chunks.push(e.data)
        recorder.onstop = () => { download(new Blob(chunks, { type: format.value }), format.ext); setProcessing(false) }
        source.start()
        recorder.start()
        setTimeout(() => { recorder.stop(); source.stop(); ctx.close() }, decoded.duration * 1000 + 500)
        return
      }
      ctx.close()
    } catch { alert('Erro na conversao. Tente outro formato de entrada.') }
    setProcessing(false)
  }, [file, format])

  const download = (blob: Blob, ext: string) => {
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${file?.name.replace(/\.[^.]+$/, '') || 'audio'}.${ext}`
    a.click()
    URL.revokeObjectURL(url)
  }

  const jsonLd = { '@context': 'https://schema.org', '@type': 'WebApplication', name: 'Converter Audio Online Gratis', url: 'https://audio.itbooster.com.br/converter-audio', applicationCategory: 'MultimediaApplication', operatingSystem: 'Web', offers: { '@type': 'Offer', price: '0', priceCurrency: 'BRL' } }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="max-w-2xl mx-auto px-4 py-8">
        <Breadcrumbs items={[{ label: 'Inicio', href: '/' }, { label: 'Converter Audio' }]} />
        <h1 className="text-3xl font-bold text-center mb-2">Converter Audio Online Gratis</h1>
        <p className="text-center text-gray-500 mb-8">Converta entre formatos de audio sem instalar nada.</p>

        <div className="bg-white rounded-2xl shadow-lg p-6">
          <label className="block border-2 border-dashed border-gray-300 rounded-xl p-8 text-center cursor-pointer hover:border-primary-400 transition-colors mb-4">
            <input type="file" accept="audio/*" className="hidden" onChange={e => e.target.files?.[0] && setFile(e.target.files[0])} />
            {file ? <p className="font-medium text-gray-700">{file.name} ({(file.size / 1024 / 1024).toFixed(1)} MB)</p> : <p className="text-gray-500">Clique para selecionar um arquivo de audio</p>}
          </label>

          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">Converter para:</label>
            <div className="flex gap-2">
              {FORMATS.map(f => (
                <button key={f.ext} onClick={() => setFormat(f)} className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${format.ext === f.ext ? 'bg-primary-500 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          <button onClick={handleConvert} disabled={!file || processing} className="w-full py-3 bg-primary-500 text-white rounded-lg font-semibold hover:bg-primary-600 transition-colors disabled:opacity-50">
            {processing ? 'Convertendo...' : `Converter para ${format.label}`}
          </button>
        </div>

        <MultiAd slot="1982393284" />

        <section className="mt-10 prose prose-gray max-w-none">
          <h2 className="text-xl font-bold">Como converter audio online</h2>
          <p>Selecione o arquivo que deseja converter, escolha o formato de saida e clique em converter. O processamento acontece inteiramente no seu navegador usando Web Audio API. Nenhum arquivo e enviado para servidores.</p>
          <p>Formatos suportados dependem do seu navegador. WAV funciona em todos. WebM e OGG funcionam no Chrome e Firefox. Para conversao para MP3, recomendamos usar o formato WAV como intermediario.</p>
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
