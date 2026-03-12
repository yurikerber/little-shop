import { MessageCircle } from "lucide-react";

export default function Header({ whatsappNumber }) {
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=Olá! Vi os itens à venda na mudança.`;

  return (
    <header className="bg-stone-900 text-stone-100 border-b border-stone-700">
      <div className="max-w-6xl mx-auto px-4 py-5 flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-xl font-semibold tracking-tight">
          <span className="text-stone-500 font-normal">Itens à venda</span>
        </h1>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-emerald-500 transition-colors"
        >
          <MessageCircle className="size-4" aria-hidden />
          Fale conosco
        </a>
      </div>
    </header>
  );
}
