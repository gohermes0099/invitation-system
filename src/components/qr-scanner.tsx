'use client'

import { useState, useEffect, useRef } from 'react'
import { Html5Qrcode } from 'html5-qrcode'
import { Camera, X, Flashlight, SwitchCamera, Volume2 } from 'lucide-react'
import { Button } from './ui/button'
import { cn } from '@/lib/utils'

interface QRScannerProps {
  onScan: (token: string) => void
  onClose: () => void
  lastScan?: { name: string; time: Date } | null
}

export function QRScanner({ onScan, onClose, lastScan }: QRScannerProps) {
  const [isScanning, setIsScanning] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [flashOn, setFlashOn] = useState(false)
  const [soundOn, setSoundOn] = useState(true)
  const scannerRef = useRef<Html5Qrcode | null>(null)
  const videoRef = useRef<HTMLDivElement>(null)

  const startScanner = async () => {
    try {
      setError(null)
      const scanner = new Html5Qrcode('qr-reader')
      scannerRef.current = scanner

      await scanner.start(
        { facingMode: 'environment' },
        {
          fps: 10,
          qrbox: { width: 250, height: 250 },
        },
        (decodedText) => {
          if (soundOn) {
            const audio = new Audio('data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2teleVk5WpvR2qxtUk5Wj9Thp3BRTVmK0+Suc1Q8YZTN46lxUoBWj9Lln2xPPV6M0eKdb01BYI7N35dpT0lfjM/gm2tLSWOOzN6WaU5LYZDK3JJmT0tfjsncj2ZOT2GQydyOZk5PYZDI3I5mT09hkMjcjWdOT2GQyNyNZ05PYZDI3I1nTk9hkMjcjWdOT2GQyNyNZ05PYZDI')
            audio.volume = 0.3
            audio.play().catch(() => {})
          }
          onScan(decodedText)
        },
        () => {}
      )
      setIsScanning(true)
    } catch (err) {
      console.error('Scanner error:', err)
      setError('No se pudo iniciar la cámara. Permisos denegados.')
    }
  }

  const stopScanner = async () => {
    if (scannerRef.current) {
      try {
        await scannerRef.current.stop()
        scannerRef.current = null
      } catch (err) {
        console.error('Stop scanner error:', err)
      }
      setIsScanning(false)
    }
  }

  useEffect(() => {
    return () => {
      stopScanner()
    }
  }, [])

  return (
    <div className="fixed inset-0 z-50 bg-dark-bg flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between p-4">
        <h2 className="text-white font-medium">Escanear QR</h2>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setSoundOn(!soundOn)}
            className={cn(
              'p-2 rounded-full',
              soundOn ? 'bg-white/20 text-white' : 'bg-white/10 text-white/50'
            )}
          >
            <Volume2 className="w-5 h-5" />
          </button>
          <button onClick={onClose} className="p-2 rounded-full bg-white/10 text-white">
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Scanner */}
      <div className="flex-1 flex flex-col items-center justify-center p-4">
        {!isScanning ? (
          <div className="text-center">
            <div className="w-64 h-64 mx-auto mb-6 rounded-2xl bg-white/10 flex items-center justify-center">
              <Camera className="w-16 h-16 text-white/50" />
            </div>
            <Button onClick={startScanner} size="lg">
              Iniciar Cámara
            </Button>
            {error && (
              <p className="mt-4 text-error text-sm">{error}</p>
            )}
          </div>
        ) : (
          <div className="relative">
            <div id="qr-reader" ref={videoRef} className="rounded-2xl overflow-hidden" />
            <div className="absolute inset-0 pointer-events-none">
              <div className="absolute inset-0 border-2 border-accent rounded-2xl animate-pulse-scan" />
            </div>
          </div>
        )}
      </div>

      {/* Last scan */}
      {lastScan && (
        <div className="p-4 bg-white/10">
          <div className="flex items-center gap-3 text-white">
            <div className="w-10 h-10 rounded-full bg-success flex items-center justify-center">
              ✓
            </div>
            <div>
              <p className="font-medium">{lastScan.name}</p>
              <p className="text-sm text-white/70">
                Escaneado {lastScan.time.toLocaleTimeString('es-ES')}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Controls */}
      {isScanning && (
        <div className="p-4 flex justify-center gap-4">
          <Button variant="secondary" onClick={stopScanner}>
            Detener
          </Button>
        </div>
      )}
    </div>
  )
}
