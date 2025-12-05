import React from 'react';
import { Camera } from 'lucide-react';

function ItemCard({ item, onClick }) {
  return (
    <div
      onClick={onClick}
      className="bg-white rounded-xl shadow-md overflow-hidden cursor-pointer hover:shadow-xl transition-shadow"
    >
      <div className="aspect-video bg-gray-200 flex items-center justify-center overflow-hidden">
        {item.photo ? (
          <img src={item.photo} alt={item.name} className="w-full h-full object-cover" />
        ) : (
          <Camera size={48} className="text-gray-400" />
        )}
      </div>
      <div className="p-4">
        <h3 className="text-xl font-semibold text-gray-900 mb-2">{item.name}</h3>
        <p className="text-gray-600 line-clamp-2">{item.description}</p>
        {item.recipient && (
          <p className="text-sm text-amber-700 mt-2">For: {item.recipient}</p>
        )}
      </div>
    </div>
  );
}

export default ItemCard;