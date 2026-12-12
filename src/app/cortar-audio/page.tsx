'use client'

import { useState, useRef, useCallback } from 'react'
import Breadcrumbs from '@/components/Breadcrumbs'
import MultiAd from '@/components/MultiAd'

export default function CortarAudio() {
  const [file, setFile] = useState<File | null>(null)
  const [duration, setDuration] = useState(0)
  const [start, setStart] = useState(0)
  const [end, setEnd] = useState(0)
  const [processing, setProcessing] = useState(false)
  const audioRef = useRef<HTMLAudioElement>(null)

  const handleFile = useCallback((f: File) => {
    setFile(f)
    const url = URL.createObjectURL(f)
    const audio = new Audio(url)
    audio.addEventListener('loadedmetadata', () => {
      setDuration(audio.duration)
      setEnd(audio.duration)
    })
  }, [])

  const handleCut = useCallback(async () => {
    if (!file) return
    setProcessing(true)
    try {
      const ctx = new AudioContext()
      const buffer = await file.arrayBuffer()
      const decoded = await ctx.decodeAudioData(buffer)
      const startSample = Math.floor(start * decoded.sampleRate)
      const endSample = Math.floor(end * decoded.sampleRate)
      const length = endSample - startSample
      const offlineCtx = new OfflineAudioContext(decoded.numberOfChannels, length, decoded.sampleRate)
      const source = offlineCtx.createBufferSource()
      source.buffer = decoded
      source.connect(offlineCtx.destination)
      source.start(0, start, end - start)
      const rendered = await offlineCtx.startRendering()
      const wav = audioBufferToWav(rendered)
      const blob = new Blob([wav], { type: 'audio/wav' })
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `${file.name.replace(/\.[^.]+$/, '')}_cortado.wav`
      a.click()
      URL.revokeObjectURL(url)
      ctx.close()
    } catch (e) { alert('Erro ao cortar audio. Tente outro formato.') }
    setProcessing(false)
  }, [file, start, end])

  const fmt = (s: number) => {
    const m = Math.floor(s / 60)
    const sec = Math.floor(s % 60)
    return `${m}:${sec.toString().padStart(2, '0')}`
  }

  const jsonLd = { '@context': 'https://schema.org', '@type': 'WebApplication', name: 'Cortar Audio Online Gratis', url: 'https://audio.itbooster.com.br/cortar-audio', applicationCategory: 'MultimediaApplication', operatingSystem: 'Web', offers: { '@type': 'Offer', price: '0', priceCurrency: 'BRL' } }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="max-w-2xl mx-auto px-4 py-8">
        <Breadcrumbs items={[{ label: 'Inicio', href: '/' }, { label: 'Cortar Audio' }]} />
        <h1 className="text-3xl font-bold text-center mb-2">Cortar Audio Online Gratis</h1>
        <p className="text-center text-gray-500 mb-8">Selecione um trecho e baixe. Sem upload, tudo no navegador.</p>

        <div className="bg-white rounded-2xl shadow-lg p-6">
          {!file ? (
            <label className="block border-2 border-dashed border-gray-300 rounded-xl p-12 text-center cursor-pointer hover:border-primary-400 transition-colors">
              <input type="file" accept="audio/*" className="hidden" onChange={e => e.target.files?.[0] && handleFile(e.target.files[0])} />
              <p className="text-lg font-medium text-gray-600">Clique ou arraste um arquivo de audio</p>
              <p className="text-sm text-gray-400 mt-1">MP3, WAV, OGG, AAC, FLAC</p>
            </label>
          ) : (
            <>
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-medium text-gray-700 truncate">{file.name}</span>
                <button onClick={() => { setFile(null); setDuration(0) }} className="text-sm text-red-500 hover:underline">Remover</button>
              </div>
              <audio ref={audioRef} src={URL.createObjectURL(file)} controls className="w-full mb-4" />
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-sm text-gray-600 mb-1">Inicio: {fmt(start)}</label>
                  <input type="range" min="0" max={duration} step="0.1" value={start} onChange={e => setStart(Math.min(Number(e.target.value), end - 0.1))} className="w-full" />
                </div>
                <div>
                  <label className="block text-sm text-gray-600 mb-1">Fim: {fmt(end)}</label>
                  <input type="range" min="0" max={duration} step="0.1" value={end} onChange={e => setEnd(Math.max(Number(e.target.value), start + 0.1))} className="w-full" />
                </div>
              </div>
              <p className="text-sm text-gray-500 text-center mb-4">Trecho selecionado: {fmt(start)} - {fmt(end)} ({fmt(end - start)})</p>
              <button onClick={handleCut} disabled={processing} className="w-full py-3 bg-primary-500 text-white rounded-lg font-semibold hover:bg-primary-600 transition-colors disabled:opacity-50">
                {processing ? 'Cortando...' : 'Cortar e Baixar'}
              </button>
            </>
          )}
        </div>

        <MultiAd slot="7043148278" />

        <section className="mt-10 prose prose-gray max-w-none">
          <h2 className="text-xl font-bold">Como cortar audio online</h2>
          <p>Selecione o arquivo de audio do seu dispositivo, ajuste os pontos de inicio e fim usando os controles deslizantes, e clique em &quot;Cortar e Baixar&quot;. O audio e processado inteiramente no seu navegador usando Web Audio API, sem enviar nenhum dado para servidores.</p>
          <p>O resultado e baixado em formato WAV com qualidade original. Ideal para cortar musicas, criar amostras de audio, editar podcasts ou preparar audios para apresentacoes.</p>
        </section>
      </div>
    </>
  )
}

function audioBufferToWav(buffer: AudioBuffer): ArrayBuffer {
  const numChannels = buffer.numberOfChannels
  const sampleRate = buffer.sampleRate
  const format = 1
  const bitDepth = 16
  const bytesPerSample = bitDepth / 8
  const blockAlign = numChannels * bytesPerSample
  const dataLength = buffer.length * blockAlign
  const bufferLength = 44 + dataLength
  const arrayBuffer = new ArrayBuffer(bufferLength)
  const view = new DataView(arrayBuffer)
  const writeString = (offset: number, str: string) => { for (let i = 0; i < str.length; i++) view.setUint8(offset + i, str.charCodeAt(i)) }
  writeString(0, 'RIFF'); view.setUint32(4, 36 + dataLength, true); writeString(8, 'WAVE')
  writeString(12, 'fmt '); view.setUint32(16, 16, true); view.setUint16(20, format, true)
  view.setUint16(22, numChannels, true); view.setUint32(24, sampleRate, true)
  view.setUint32(28, sampleRate * blockAlign, true); view.setUint16(32, blockAlign, true)
  view.setUint16(34, bitDepth, true); writeString(36, 'data'); view.setUint32(40, dataLength, true)
  const channels = Array.from({ length: numChannels }, (_, i) => buffer.getChannelData(i))
  let offset = 44
  for (let i = 0; i < buffer.length; i++) {
    for (let ch = 0; ch < numChannels; ch++) {
      const sample = Math.max(-1, Math.min(1, channels[ch][i]))
      view.setInt16(offset, sample < 0 ? sample * 0x8000 : sample * 0x7FFF, true)
      offset += 2
    }
  }
  return arrayBuffer
}
