import { Search } from 'lucide-react';

interface FilterBarProps {
  brandFilter: string;
  typeFilter: string;
  colorFilter: string;
  onBrandChange: (brand: string) => void;
  onTypeChange: (type: string) => void;
  onColorChange: (color: string) => void;
}

export function FilterBar({
  brandFilter,
  typeFilter,
  colorFilter,
  onBrandChange,
  onTypeChange,
  onColorChange,
}: FilterBarProps) {
  return (
    <div className="bg-white rounded-2xl shadow-md p-6 mb-12">
      <div className="flex items-center gap-3 mb-6">
        <Search className="w-6 h-6 text-slate-600" />
        <h2 className="text-2xl font-bold text-slate-900">Smart Case Finder</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">Brand</label>
          <select
            value={brandFilter}
            onChange={(e) => onBrandChange(e.target.value)}
            className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white text-slate-900 transition-all"
          >
            <option value="">All Brands</option>
            <option value="iPhone">iPhone</option>
            <option value="Samsung">Samsung</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">Type</label>
          <select
            value={typeFilter}
            onChange={(e) => onTypeChange(e.target.value)}
            className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white text-slate-900 transition-all"
          >
            <option value="">All Types</option>
            <option value="Leather">Leather</option>
            <option value="Silicone">Silicone</option>
            <option value="Clear">Clear</option>
            <option value="Rugged">Rugged</option>
            <option value="Wood">Wood</option>
            <option value="Fabric">Fabric</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">Color</label>
          <select
            value={colorFilter}
            onChange={(e) => onColorChange(e.target.value)}
            className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white text-slate-900 transition-all"
          >
            <option value="">All Colors</option>
            <option value="Black">Black</option>
            <option value="Blue">Blue</option>
            <option value="Brown">Brown</option>
            <option value="Gray">Gray</option>
            <option value="Graphite">Graphite</option>
            <option value="Natural">Natural</option>
            <option value="Transparent">Transparent</option>
          </select>
        </div>
      </div>
    </div>
  );
}
