import { useState } from "react";
import data from "./data/items.json";
import Header from "./components/Header";
import Footer from "./components/Footer";
import ProductCard from "./components/ProductCard";
import ProductModal from "./components/ProductModal";

const whatsappNumber = data.whatsappNumber ?? "5551995285287";
const items = data.items ?? [];

const ALL_CATEGORIES = "Todos";

function App() {
  const [selectedItem, setSelectedItem] = useState(null);

  return (
    <div className="min-h-screen flex flex-col bg-stone-950 text-stone-200">
      <Header whatsappNumber={whatsappNumber} />

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 py-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item) => (
            <ProductCard key={item.id} item={item} onSelect={setSelectedItem} />
          ))}
        </div>

        {items.length === 0 && (
          <p className="text-center text-stone-500 py-12">
            Nenhum item nesta categoria no momento.
          </p>
        )}
      </main>

      <Footer whatsappNumber={whatsappNumber} />

      {selectedItem && (
        <ProductModal
          item={selectedItem}
          whatsappNumber={whatsappNumber}
          onClose={() => setSelectedItem(null)}
        />
      )}
    </div>
  );
}

export default App;
