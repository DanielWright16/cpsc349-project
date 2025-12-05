import React, { useState, useEffect } from 'react';
import LoginScreen from './components/auth/LoginScreen';
import Header from './components/layout/Header';
import InventoryView from './components/inventory/InventoryView';
import CreateItemView from './components/item/CreateItemView';
import ItemDetailView from './components/item/ItemDetailView';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [view, setView] = useState('inventory');
  const [items, setItems] = useState([]);
  const [selectedItem, setSelectedItem] = useState(null);

  useEffect(() => {
    if (isAuthenticated) {
      const savedItems = JSON.parse(localStorage.getItem('heirloomItems') || '[]');
      setItems(savedItems);
    }
  }, [isAuthenticated]);

  useEffect(() => {
    if (isAuthenticated && items.length >= 0) {
      localStorage.setItem('heirloomItems', JSON.stringify(items));
    }
  }, [items, isAuthenticated]);

  const handleLogin = (email, password) => {
    setIsAuthenticated(true);
    setCurrentUser({ email, name: email.split('@')[0] });
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setCurrentUser(null);
    setView('inventory');
    setItems([]);
  };

  const addItem = (item) => {
    const newItem = { ...item, id: Date.now().toString() };
    setItems([...items, newItem]);
    setView('inventory');
  };

  const updateItem = (updatedItem) => {
    setItems(items.map(item => item.id === updatedItem.id ? updatedItem : item));
    setSelectedItem(updatedItem);
  };

  const deleteItem = (id) => {
    setItems(items.filter(item => item.id !== id));
    setView('inventory');
    setSelectedItem(null);
  };

  if (!isAuthenticated) {
    return <LoginScreen onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-50">
      <Header user={currentUser} onLogout={handleLogout} />
      
      <main className="max-w-7xl mx-auto px-4 py-8">
        {view === 'inventory' && (
          <InventoryView 
            items={items}
            onCreateNew={() => setView('create')}
            onViewItem={(item) => {
              setSelectedItem(item);
              setView('detail');
            }}
          />
        )}
        
        {view === 'create' && (
          <CreateItemView 
            onSave={addItem}
            onCancel={() => setView('inventory')}
          />
        )}
        
        {view === 'detail' && selectedItem && (
          <ItemDetailView 
            item={selectedItem}
            onBack={() => setView('inventory')}
            onDelete={deleteItem}
            onUpdate={updateItem}
          />
        )}
      </main>
    </div>
  );
//   return (
//     <div style={{ padding: '50px', fontSize: '24px' }}>
//       <h1>Hello! React is working!</h1>
//     </div>
//   );
}

export default App;