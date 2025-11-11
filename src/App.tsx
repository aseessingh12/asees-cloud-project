import { useState, useEffect } from 'react';
import { ShoppingBag, Lock } from 'lucide-react';
import { Hero } from './components/Hero';
import { FilterBar } from './components/FilterBar';
import { ProductGrid } from './components/ProductGrid';
import { Cart } from './components/Cart';
import { AdminPanel } from './components/AdminPanel';
import { Testimonials } from './components/Testimonials';
import { Footer } from './components/Footer';
import { CartProvider, useCart } from './context/CartContext';
import { supabase } from './lib/supabase';

interface Product {
  id: string;
  name: string;
  brand: string;
  type: string;
  color: string;
  price: number;
  image_url: string;
  description: string;
  stock: number;
  featured: boolean;
}

function AppContent() {
  const [products, setProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [brandFilter, setBrandFilter] = useState('');
  const [typeFilter, setTypeFilter] = useState('');
  const [colorFilter, setColorFilter] = useState('');
  const [cartOpen, setCartOpen] = useState(false);
  const [adminOpen, setAdminOpen] = useState(false);
  const { itemCount } = useCart();

  useEffect(() => {
    fetchProducts();
  }, []);

  useEffect(() => {
    applyFilters();
  }, [products, brandFilter, typeFilter, colorFilter]);

  const fetchProducts = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .order('featured', { ascending: false });

    if (!error && data) {
      setProducts(data);
    }
    setLoading(false);
  };

  const applyFilters = () => {
    let filtered = [...products];

    if (brandFilter) {
      filtered = filtered.filter((p) => p.brand === brandFilter);
    }
    if (typeFilter) {
      filtered = filtered.filter((p) => p.type === typeFilter);
    }
    if (colorFilter) {
      filtered = filtered.filter((p) => p.color === colorFilter);
    }

    setFilteredProducts(filtered);
  };

  const handleBrandFilter = (brand: 'iPhone' | 'Samsung' | null) => {
    setBrandFilter(brand || '');
    const element = document.getElementById('products-section');
    element?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="min-h-screen bg-white">
      <header className="fixed top-0 left-0 right-0 bg-white/90 backdrop-blur-lg shadow-sm z-30">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-slate-900">Mobile11</h1>
          <div className="flex items-center gap-4">
            <button
              onClick={() => setAdminOpen(true)}
              className="p-2 hover:bg-slate-100 rounded-full transition-colors"
            >
              <Lock className="w-6 h-6 text-slate-700" />
            </button>
            <button
              onClick={() => setCartOpen(true)}
              className="relative p-2 hover:bg-slate-100 rounded-full transition-colors"
            >
              <ShoppingBag className="w-6 h-6 text-slate-700" />
              {itemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-blue-600 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                  {itemCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      <div className="pt-20">
        <Hero onBrandFilter={handleBrandFilter} />

        <section id="products-section" className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-slate-900 mb-4">Our Collection</h2>
              <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                Discover premium cases designed for your device. Each piece combines style with
                protection.
              </p>
            </div>

            <FilterBar
              brandFilter={brandFilter}
              typeFilter={typeFilter}
              colorFilter={colorFilter}
              onBrandChange={setBrandFilter}
              onTypeChange={setTypeFilter}
              onColorChange={setColorFilter}
            />

            <ProductGrid products={filteredProducts} loading={loading} />
          </div>
        </section>

        <Testimonials />
        <Footer />
      </div>

      <Cart isOpen={cartOpen} onClose={() => setCartOpen(false)} />
      <AdminPanel isOpen={adminOpen} onClose={() => setAdminOpen(false)} />
    </div>
  );
}

function App() {
  return (
    <CartProvider>
      <AppContent />
    </CartProvider>
  );
}

export default App;
