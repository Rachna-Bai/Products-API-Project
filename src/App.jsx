
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Product from './pages/Product'
import Weather from './pages/Weather'
import Navbar from './components/Navbar'
import ProductDetails from './pages/ProductDetails'

function App() {
  return (
    <>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route
          path='/weather'
          element={<Weather />}
          />
          <Route
          path='/product'
          element={<Product />}
          />
          <Route
          path='/product/:id'
          element={<ProductDetails />}
          />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
