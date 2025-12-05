import React from 'react';
import { Plus } from 'lucide-react';
import ItemCard from './ItemCard';

function InventoryView({ items, onCreateNew, onViewItem }) {
  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-3xl font-bold text-gray-900">Your Heirlooms</h2>
        <button
          onClick={onCreateNew}
          className="flex items-center gap-2 bg-amber-600 text-white px-6 py-3 text-xl rounded-lg hover:bg-amber-700 transition-colors"
        >
          <Plus size={24} />
          Add New Item
        </button>
      </div>
      
      {items.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-2xl text-gray-500 mb-6">No heirlooms yet. Start preserving your memories!</p>
          <button
            onClick={onCreateNew}
            className="bg-amber-600 text-white px-8 py-4 text-xl rounded-lg hover:bg-amber-700 transition-colors"
          >
            Create Your First Heirloom
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map(item => (
            <ItemCard key={item.id} item={item} onClick={() => onViewItem(item)} />
          ))}
        </div>
      )}
    </div>
  );
}

export default InventoryView;