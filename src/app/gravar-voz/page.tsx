'use client'

import { useState, useRef, useCallback } from 'react'
import Breadcrumbs from '@/components/Breadcrumbs'
import MultiAd from '@/components/MultiAd'

export default function GravarVoz() {
  const [recording, setRecording] = useState(false)
  const [audioUrl, setAudioUrl] = useState<string | null>(null)
  const [elapsed, setElapsed] = useState(0)
  const recorderRef = useRef<MediaRecorder | null>(null)
  const chunksRef = useRef<Blob[]>([])
  const timerRef = useRef<NodeJS.Timeout | null>(null)

  const startRecording = useCallback(async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      const recorder = new MediaRecorder(stream)
      recorderRef.current = recorder
      chunksRef.current = []
      recorder.ondataavailable = e => chunksRef.current.push(e.data)
      recorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: recorder.mimeType })
        setAudioUrl(URL.createObjectURL(blob))
        stream.getTracks().forEach(t => t.stop())
      }
      recorder.start()
      setRecording(true)
      setAudioUrl(null)
      setElapsed(0)
      timerRef.current = setInterval(() => setElapsed(p => p + 1), 1000)
    } catch {
      alert('Nao foi possivel acessar o microfone. Verifique as permissoes do navegador.')
    }
  }, [])

  const stopRecording = useCallback(() => {
    recorderRef.current?.stop()
    setRecording(false)
    if (timerRef.current) clearInterval(timerRef.current)
  }, [])

  const download = useCallback(() => {
    if (!audioUrl) return
    const a = document.createElement('a')
    a.href = audioUrl
    a.download = `gravacao_${new Date().toISOString().slice(0, 19).replace(/[T:]/g, '-')}.webm`
    a.click()
  }, [audioUrl])

  const fmt = (s: number) => `${Math.floor(s / 60).toString().padStart(2, '0')}:${(s % 60).toString().padStart(2, '0')}`

  const jsonLd = { '@context': 'https://schema.org', '@type': 'WebApplication', name: 'Gravador de Voz Online Gratis', url: 'https://audio.itbooster.com.br/gravar-voz', applicationCategory: 'MultimediaApplication', operatingSystem: 'Web', offers: { '@type': 'Offer', price: '0', priceCurrency: 'BRL' } }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="max-w-2xl mx-auto px-4 py-8">
        <Breadcrumbs items={[{ label: 'Inicio', href: '/' }, { label: 'Gravar Voz' }]} />
        <h1 className="text-3xl font-bold text-center mb-2">Gravador de Voz Online Gratis</h1>
        <p className="text-center text-gray-500 mb-8">Grave audio do microfone direto no navegador. Sem instalar nada.</p>

        <div className="bg-white rounded-2xl shadow-lg p-8 text-center">
          <div className="mb-6">
            {recording ? (
              <div className="inline-flex items-center gap-3">
                <div className="w-4 h-4 bg-red-500 rounded-full animate-pulse" />
                <span className="font-mono text-4xl font-bold text-red-600">{fmt(elapsed)}</span>
              </div>
            ) : (
              <div className="text-6xl mb-2">🎤</div>
            )}
          </div>

          <div className="flex justify-center gap-3 mb-6">
            {!recording ? (
              <button onClick={startRecording} className="px-8 py-3 bg-red-500 text-white rounded-full font-semibold text-lg hover:bg-red-600 transition-colors">
                Gravar
              </button>
            ) : (
              <button onClick={stopRecording} className="px-8 py-3 bg-gray-800 text-white rounded-full font-semibold text-lg hover:bg-gray-900 transition-colors">
                Parar
              </button>
            )}
          </div>

          {audioUrl && (
            <div className="mt-6 space-y-4">
              <audio src={audioUrl} controls className="w-full" />
              <div className="flex gap-3 justify-center">
                <button onClick={download} className="px-6 py-2 bg-primary-500 text-white rounded-lg font-medium hover:bg-primary-600 transition-colors">
                  Baixar Gravacao
                </button>
                <button onClick={() => { setAudioUrl(null); setElapsed(0) }} className="px-6 py-2 bg-gray-200 text-gray-700 rounded-lg font-medium hover:bg-gray-300 transition-colors">
                  Nova Gravacao
                </button>
              </div>
            </div>
          )}
        </div>

        <MultiAd slot="1982393284" />

        <section className="mt-10 prose prose-gray max-w-none">
          <h2 className="text-xl font-bold">Como gravar voz online</h2>
          <p>Clique em &quot;Gravar&quot;, permita o acesso ao microfone quando solicitado pelo navegador, e comece a falar. Clique em &quot;Parar&quot; quando terminar. Voce podera ouvir a gravacao e baixa-la.</p>
          <p>A gravacao e feita usando a API MediaRecorder do navegador. O audio e processado localmente e nunca e enviado para servidores. Funciona em Chrome, Firefox, Edge e Safari.</p>
          <p>Dica: para melhor qualidade, use fones com microfone ou um microfone externo, e grave em ambiente silencioso.</p>
        </section>
      </div>
    </>
  )
}
