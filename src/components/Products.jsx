import React, { useEffect, useState } from 'react'
import axios from 'axios'
import Loader from './Loader.jsx'
import { useNavigate } from 'react-router-dom'
const Products = () => {

  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(false)
  const fetchData = async () => {
    setLoading(true)
    const response =await axios.get("https://fakestoreapi.com/products")
    // console.log(response.data)
    setProducts(response.data)
    setLoading(false)
  }

  console.log(products)
  useEffect(() => {
   fetchData()
  }, [])
  if(loading){
    return <Loader className={'p-20'}/>
  }
  return (
    <div className='grid grid-cols-5 gap-4 p-6 max-[1200px]:grid-cols-4 max-[900px]:grid-cols-3 max-[600px]:grid-cols-2 max-[400px]:grid-cols-1'>
    
      {products.map((item) => {
        return (
          <ProductCard details={item} key={item.id}/>
        )
      })}
    </div>
  )
}

const ProductCard = ({details}) => {

  const navigate = useNavigate()
  return (
    <div onClick={() => navigate(`/products/${details.id}`)} className="bg-gray-700 rounded-lg group">
            <img src={details.image} alt="" className='aspect-square object-contain group-hover:scale-90 transition-all duration-400'/>
            <div className='p-5 text-white'>
              <h1 className='text-xl line-clamp-2 group-hover:text-blue-400'>{details.title}</h1>
            <p className='text-xl font-medium '>Rs{details.price}</p>
            <p className='bg-green-600 w-fit py-1 px-4 rounded-lg'> ⭐{details.rating.rate}</p>
            <p>{details.rating.count}</p>
            </div>
          </div>
  )
}

export default Products
