import { ShoppingCart } from 'lucide-react';
import { useCart } from '../context/CartContext';

interface Product {
  id: string;
  name: string;
  brand: string;
  type: string;
  color: string;
  price: number;
  image_url: string;
  description: string;
}

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();

  return (
    <div className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
      <div className="aspect-square overflow-hidden bg-slate-50">
        <img
          src={product.image_url}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        />
      </div>

      <div className="p-6">
        <div className="flex items-start justify-between mb-2">
          <div>
            <span className="text-xs font-semibold text-blue-600 uppercase tracking-wider">
              {product.brand}
            </span>
            <h3 className="text-lg font-semibold text-slate-900 mt-1">{product.name}</h3>
          </div>
        </div>

        <p className="text-sm text-slate-600 mb-4 line-clamp-2">{product.description}</p>

        <div className="flex items-center gap-2 mb-4">
          <span className="px-3 py-1 bg-slate-100 text-slate-700 text-xs rounded-full font-medium">
            {product.type}
          </span>
          <span className="px-3 py-1 bg-slate-100 text-slate-700 text-xs rounded-full font-medium">
            {product.color}
          </span>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-2xl font-bold text-slate-900">${product.price}</span>
          <button
            onClick={() => addToCart(product)}
            className="group/btn px-4 py-2 bg-slate-900 text-white rounded-full hover:bg-blue-600 transition-all duration-300 flex items-center gap-2 hover:gap-3 shadow-md hover:shadow-lg"
          >
            <ShoppingCart className="w-4 h-4" />
            <span className="text-sm font-medium">Add</span>
          </button>
        </div>
      </div>
    </div>
  );
}
