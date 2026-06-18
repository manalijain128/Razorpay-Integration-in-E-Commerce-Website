
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Products from './pages/Products'
import PaymentSuccess from './pages/PaymentSuccess'
import PaymentFailed from './pages/PaymentFailed'
import Cart from './pages/Cart'
import ProductDetail from './pages/ProductDetail'
import ScrollToTop from './pages/ScrollToTop'
function App() {


  return (
    <>
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          
          <Route path="/" element={<Products />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="/payment-success" element={<PaymentSuccess />} />
          <Route path="/payment-failed" element={<PaymentFailed />} />
          <Route path="/cart" element={<Cart />} />
        </Routes>
      
        </BrowserRouter>
    </>
  )
}

export default App
