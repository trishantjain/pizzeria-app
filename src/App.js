// import logo from './logo.svg';
import './App.css';
import { Route, Routes, BrowserRouter } from 'react-router-dom'
import Home from './pages/Home';
import Navbar from './components/Navbar';
import Cart from './pages/Cart';
import OrderPizza from './pages/OrderPizza';
import BuildPizza from './pages/BuildPizza';
import { CartProvider } from './context/CartContext';
import Login from './pages/Login';
import Signup from './pages/Signup';
import { AuthProvider } from './context/AuthContext';

function App() {
  return (
    // <AuthProvider>
      <CartProvider>
        <div className="App">
          <BrowserRouter>
            <Navbar />
            <Routes>
              <Route path='/' element={<Home />} />
              <Route path='/cart' element={<Cart />} />
              <Route path='/order' element={<OrderPizza />} />
              <Route path='/build' element={<BuildPizza />} />
              <Route path='/login' element={<Login />} />
              <Route path='/signup' element={<Signup />} />
            </Routes>
          </BrowserRouter>
        </div>
      </CartProvider>
    // </AuthProvider>
  );
}

export default App;
