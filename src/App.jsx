import React from 'react'
import { BrowserRouter, Routes, Route} from "react-router-dom";
import Home from './Home';
import Product from './Product';
import ProductDetail from './ProductDetail';
import Breadcrumbs from './breadcrumbs';
const App = () => {
  
  return (
    <BrowserRouter>
        <div className='app'>
          <h1>Breadcrumbs</h1>
          <Breadcrumbs/>
          <Routes>
          <Route path = "/" element={<Home/>}/>
          <Route path="/products" element = {<Product/>}/>
          <Route path="/product/:id" element = {<ProductDetail/>}/>

          </Routes>
        </div>
    </BrowserRouter>
    
  )
}

export default App
