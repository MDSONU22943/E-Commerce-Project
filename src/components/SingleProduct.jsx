import React from 'react'
import { useParams } from 'react-router-dom'
import axios from 'axios'
import { useEffect, useState } from 'react'
import Loader from './Loader.jsx'


const SingleProduct = () => {
    const {id} =useParams()
    // console.log(params)

    const [product, setProduct] = useState([])
      const [loading, setLoading] = useState(false)
      const fetchData = async () => {
        setLoading(true)
        const response =await axios.get(`https://fakestoreapi.com/products/${id}`)
        // console.log(response.data)
        setProduct(response.data)
        setLoading(false)
      }
    
      console.log(product)
      useEffect(() => {
       fetchData()
      }, [])
      if(loading){
        return <Loader className={'p-20'}/>
      }
      return (
        <div className="bg-black flex justify-center items-center h-screen group">
            <img src={product?.image} alt="" className='aspect-square object-contain group-hover:scale-90 transition-all duration-400'/>
            <div className='p-5 text-white'>
              <h1 className='text-xl  group-hover:text-blue-400'>{product?.title}</h1>
            <p className='text-xl font-medium '>Rs{product?.price}</p>
            <p className='bg-green-600 w-fit py-1 px-4 rounded-lg'> ⭐{product?.rating?.rate}</p>
            <p>{product?.category}</p>
            <p>{product?.rating?.count}</p>
            <p>{product?.description}</p>
            </div>
          </div>
      )
}

export default SingleProduct
