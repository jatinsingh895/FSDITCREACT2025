import React from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import './App.css';
import Login from './component/Login';
import Registration from './component/Registration';
import Dashboard from './component/Dashboard';
import Mainlayout from './component/Mainlayout';

function App() {
  return (
    <>
      {/* <h2>Welcome to shopping cart</h2> */}
      <BrowserRouter>
        <Routes>
          <Route path='/login' element={<Login />} />
          <Route path='/registration' element={<Registration />} />
          <Route path='/dashboard' element={<Dashboard />} />
          <Route path='/mainlayout' element={<Mainlayout />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
