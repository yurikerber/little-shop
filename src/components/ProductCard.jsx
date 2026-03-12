import { MessageCircle } from "lucide-react";

export default function ProductCard({ item, onSelect }) {
  const imageUrl = item.images?.[0] ?? "/placeholder.svg";
  const priceDisplay = item.price ?? "Sob consulta";

  return (
    <article
      onClick={() => onSelect(item)}
      className="group bg-stone-800/80 border border-stone-700 rounded-xl overflow-hidden hover:border-stone-600 transition-colors cursor-pointer flex flex-col"
    >
      <div className="aspect-[3/3] bg-stone-800 overflow-hidden">
        <img
          src={imageUrl}
          alt={item.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </div>
      <div className="p-6 flex flex-col flex-1">
        {item.category && (
          <span className="text-xs font-medium text-stone-500 uppercase tracking-wider mb-1">
            {item.category}
          </span>
        )}
        <h2 className="font-semibold text-stone-100 line-clamp-2 mb-1">
          {item.title}
        </h2>
        <p className="text-emerald-400 font-medium text-lg mb-3">
          {priceDisplay}
        </p>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onSelect(item);
          }}
          className="mt-auto inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-600 px-3 py-2 text-sm font-medium text-white hover:bg-emerald-500 transition-colors"
        >
          <MessageCircle className="size-4" aria-hidden />
          Ver mais / WhatsApp
        </button>
      </div>
    </article>
  );
}
