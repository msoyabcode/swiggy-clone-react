import React, { useEffect, useState } from 'react'
import { FaArrowRight, FaArrowLeft } from "react-icons/fa6";
import Card from './Card';

const TopRest = () => {

    const [data, setData] = useState([])

    const fetchTopRestaurant = async() =>{
        const response = await fetch("https://dummyjson.com/recipes")
        const apidata = await response.json()
        setData(apidata.recipes)
    }

    useEffect(()=>{
        fetchTopRestaurant()
    },[])
   
  return (
      <div className='max-w-[1200px] mx-auto  '>

                {/* Heading  */}
            <div className=' flex my-3  '>
                <div className='text-[25px] font-bold'>
                    Top restaurant chains in Jodhpur
                </div>
                <div className='flex gap-3 ml-auto '>
                    <div  className='w-[30px] h-[30px] bg-[#e2e2e7] rounded-full flex items-center justify-center cursor-pointer'>
                        <FaArrowLeft />
                        </div>
                    <div  className='w-[30px] h-[30px] bg-[#e2e2e7] rounded-full flex items-center justify-center cursor-pointer'>
                        <FaArrowRight />
                        </div>
                </div>
            </div>

            {/* Cards */}
            <div className='flex gap-2 overflow-hidden '>
                {data.map((item)=>{
                    return <Card  key={item.id} item={item} />
                })}
            </div>
            <hr className='my-6 border-gray-200' />
        </div>
        
        
       
  )
}

export default TopRest
