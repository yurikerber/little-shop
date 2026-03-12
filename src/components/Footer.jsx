import { MessageCircle } from "lucide-react";

export default function Footer({ whatsappNumber }) {
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=Olá! Vi os itens à venda.`;

  return (
    <footer className="bg-stone-900 border-t border-stone-700 text-stone-400">
      <div className="max-w-6xl mx-auto px-4 py-8">
        <p className="text-sm text-center max-w-md mx-auto mb-4">
          Entre em contato pelo WhatsApp para combinar retirada, entrega ou
          visitar os itens.
        </p>
        <p className="text-center">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-emerald-400 hover:text-emerald-300 font-medium transition-colors"
          >
            <MessageCircle className="size-4" aria-hidden />
            Fale conosco no WhatsApp
          </a>
        </p>
      </div>
    </footer>
  );
}
