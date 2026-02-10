import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

const Home = () => {
  const navigate = useNavigate()

  const [products, setProducts] = useState([])
  useEffect(()=>{
    fetch('https://dummyjson.com/products')
    .then(res=>res.json())
    .then((res)=>{
      const sliced = res.products.slice(0,6)
      console.log(sliced)
      setProducts(sliced)
    })
  },[])

  return (
    <div className='home'>
        <div>
            <h2>Home Page</h2>
    
            <span className='trending'>Trending Products 🔥</span>
        </div>
      
        <div className='home-container' >
        <div className='home-page-product'>
            {
            products.map((product)=>{
                return <div className='product' key={product.id}>
                    <img src={product.thumbnail}></img>
                    <Link to={`/product/${product.id}`}>
                    
                    <h3 className='title'>{product.title}</h3>
                    </Link>
                </div>
            })
        }
        </div>
        <div>
            <button style={{width:"50%", padding:10, cursor:"pointer"}} onClick={() => navigate("/products")}>View All Products</button>
        </div>
        
      </div>
      
    </div>
  )
}

export default Home
