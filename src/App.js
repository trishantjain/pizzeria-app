// import logo from './logo.svg';
import './App.css';
import { Route, Routes, BrowserRouter } from 'react-router-dom'
import Home from './pages/Home';
import Navbar from './components/Navbar';
import Cart from './pages/Cart';
import OrderPizza from './pages/OrderPizza';
import BuildPizza from './pages/BuildPizza';

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/cart' element={<Cart />} />
          <Route path='/order' element={<OrderPizza />} />
          <Route path='/build' element={<BuildPizza />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
