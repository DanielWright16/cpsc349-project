import React from 'react';
import { LogOut } from 'lucide-react';

function Header({ user, onLogout }) {
  return (
    <header className="bg-white shadow-sm border-b-2 border-amber-200">
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        <h1 className="text-3xl font-bold text-amber-900">Heirloom Whispers</h1>
        <div className="flex items-center gap-4">
          <span className="text-lg text-gray-700">Hello, {user?.name}</span>
          <button
            onClick={onLogout}
            className="flex items-center gap-2 px-4 py-2 text-lg text-gray-700 hover:text-amber-900 transition-colors"
          >
            <LogOut size={20} />
            Logout
          </button>
        </div>
      </div>
    </header>
  );
}

export default Header;