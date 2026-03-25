import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Sidebar from './components/Layout/Sidebar';
import Navbar from './components/Layout/Navbar';
import Dashboard from './pages/Dashboard';
import ProductDetails from './pages/ProductDetails';
import ProductForm from './pages/ProductForm';

function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [globalSearch, setGlobalSearch] = useState('');

  return (
    <Router>
      <div className="flex min-h-screen bg-slate-50">
        <Sidebar isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} />
        
        <div className="flex-1 lg:ml-64 flex flex-col min-w-0 overflow-hidden">
          <Navbar 
            onMenuClick={() => setIsSidebarOpen(true)} 
            searchQuery={globalSearch}
            setSearchQuery={setGlobalSearch}
          />
          
          <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto">
            <Routes>
              <Route path="/" element={<Dashboard searchQuery={globalSearch} setSearchQuery={setGlobalSearch} />} />
              <Route path="/new" element={<ProductForm />} />
              <Route path="/product/:id" element={<ProductDetails />} />
              <Route path="/product/edit/:id" element={<ProductForm />} />
            </Routes>
          </main>
        </div>
      </div>
    </Router>
  );
}

export default App;
