import React,{useEffect, useState}  from 'react'
import { Link } from 'react-router-dom'

const Product = () => {
    const [products, setProducts] = useState([])
      useEffect(()=>{
        fetch('https://dummyjson.com/products')
        .then(res=>res.json())
        .then((res)=>{
          
          setProducts(res.products)
        })
      },[])
  return (
    <div>
      <h2> Product Listing </h2>
      <div className='home-page-product'>
        {
          products?.map((product)=>{
                return <div className='product' key={product.id}>
                    <img src={product.thumbnail}></img>
                    <Link to={`/product/${product.id}`}>
                    
                    <h3>{product.title}</h3>
                    </Link>
                </div>
            })
        }
       
      </div>
      
    </div>
  )
}

export default Product
