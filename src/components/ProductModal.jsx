import { useState, useEffect } from 'react'
import { X, MessageCircle, ChevronLeft, ChevronRight } from 'lucide-react'

export default function ProductModal({ item, whatsappNumber, onClose }) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const images = item?.images?.length ? item.images : ['/placeholder.svg']

  useEffect(() => {
    setCurrentImageIndex(0)
  }, [item?.id])

  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleEscape)
    return () => document.removeEventListener('keydown', handleEscape)
  }, [onClose])

  useEffect(() => {
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = ''
    }
  }, [])

  if (!item) return null

  const message = encodeURIComponent(
    `Olá! Tenho interesse no item: ${item.title}. Podemos combinar?`
  )
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${message}`

  const goPrev = () =>
    setCurrentImageIndex((i) => (i === 0 ? images.length - 1 : i - 1))
  const goNext = () =>
    setCurrentImageIndex((i) => (i === images.length - 1 ? 0 : i + 1))

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div
        className="bg-stone-900 border border-stone-700 rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-end p-2 border-b border-stone-700">
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg text-stone-400 hover:text-stone-100 hover:bg-stone-800 transition-colors"
            aria-label="Fechar"
          >
            <X className="size-5" />
          </button>
        </div>

        <div className="overflow-y-auto flex-1">
          <div className="relative aspect-[4/3] bg-stone-800">
            <img
              src={images[currentImageIndex]}
              alt={`${item.title} - foto ${currentImageIndex + 1}`}
              className="w-full h-full object-contain"
            />
            {images.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={goPrev}
                  className="absolute left-2 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/50 text-white hover:bg-black/70 transition-colors"
                  aria-label="Foto anterior"
                >
                  <ChevronLeft className="size-5" />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/50 text-white hover:bg-black/70 transition-colors"
                  aria-label="Próxima foto"
                >
                  <ChevronRight className="size-5" />
                </button>
                <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1.5">
                  {images.map((_, i) => (
                    <span
                      key={i}
                      className={`block h-1.5 rounded-full transition-all ${
                        i === currentImageIndex
                          ? 'w-4 bg-emerald-500'
                          : 'w-1.5 bg-white/50'
                      }`}
                      aria-hidden
                    />
                  ))}
                </div>
              </>
            )}
          </div>

          <div className="p-5">
            {item.category && (
              <span className="text-xs font-medium text-stone-500 uppercase tracking-wider">
                {item.category}
              </span>
            )}
            <h2 id="modal-title" className="text-xl font-semibold text-stone-100 mt-1">
              {item.title}
            </h2>
            <p className="text-emerald-400 font-medium text-lg mt-2">{item.price}</p>
            {item.condition && (
              <p className="text-sm text-stone-500 mt-1">Condição: {item.condition}</p>
            )}
            <p className="text-stone-300 mt-3 leading-relaxed">{item.description}</p>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center justify-center gap-2 w-full rounded-xl bg-emerald-600 px-4 py-3 text-base font-medium text-white hover:bg-emerald-500 transition-colors"
            >
              <MessageCircle className="size-5" aria-hidden />
              Falar no WhatsApp
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
