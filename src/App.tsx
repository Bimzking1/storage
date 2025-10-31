import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Dashboard from './pages/dashboard';
// import Inventory from './pages/inventory';
import { ToastContainer } from 'react-toastify';
// import AddInbound from './pages/add-inbound';
import Layout from './components/layout/layout';
import Inventory from './pages/inventory';
import AddInbound from './pages/add-inbound';

const App: React.FC = () => {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path='/' element={<Dashboard />} />
          <Route path='/inventory' element={<Inventory />} />
          <Route path='/inbound/add' element={<AddInbound />} />
        </Routes>
      </Layout>
      <ToastContainer />
    </BrowserRouter>
  );
};

export default App;
