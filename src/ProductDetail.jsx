import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

const ProductDetail = () => {
  const {id} = useParams()
  const [singleProduct, setSingleproduct] = useState(null)
  useEffect(()=>{
    fetch(`https://dummyjson.com/products/${id}`)
    .then((res)=>res.json())
    .then((res) =>{
        setSingleproduct(res)
    })

  },)
  return (
    <div>
      <h2>Product Summary</h2>
      
      {
        singleProduct && 
        <table className=''>
            <tr>
                <th>Description</th>
                <th>Category</th>
                <th>Price</th>
            </tr>
            <tr>
                <td>{singleProduct.description}</td>
                <td>{singleProduct.category}</td>
                <td>{singleProduct.price}</td>
            
            </tr>
        </table>
      }
      
    </div>
  )
}

export default ProductDetail


