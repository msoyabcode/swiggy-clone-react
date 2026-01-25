import React, { useEffect, useState } from 'react'
import Card from './Card'

const OnlineDelivery = () => {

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

    <div className='max-w-[1200px] mx-auto py-2 '>
    
                    {/* Heading  */}
                <div className=' flex my-3  '>
                    <div className='text-[25px] font-bold'>Restaurants with online food delivery in Jodhpur</div>
                </div>

                <div>
                    <div className='max-w-[1200px] mx-auto flex my-4 gap-4 border border-red-300'>
                        <div className='p-3 rounded-md shadow'>Filter</div>
                        <div className='p-3 rounded-md shadow'>Short By</div>
                    </div>
                </div>

                <div className='grid grid-cols-2 gap-1  md:grid-cols-4 '>
                    {data.map((item)=>{
                        return <Card key={item.id} item={item}/>
                    })}

                </div>
    </div>           
  )
}

export default OnlineDelivery
