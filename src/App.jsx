import './styles/App.css'
import { Outlet } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import { useState } from 'react';

function App() {
  const [cart, setCart] = useState([]);
  console.log(cart);
  return (
    <>
      <Navbar cart={cart}/>
      <Outlet context={{cart, setCart}}/>
    </>
  )
}

export default App
