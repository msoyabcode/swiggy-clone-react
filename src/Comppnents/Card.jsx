import React from 'react'

const Card = ({item}) => {
  return (
    <div className=' {`${item.width} shrink-0 mb-4 }'>

        <div className=' group h-[195px] rounded-[15px] overflow-hidden relative'>
        
         {/* ✅ Image from API */}
            <img className='object-cover w-full h-full group-hover:scale-105 transition-transform duration-300 '
            src={item.image} alt="" />


        {/* ✅ Price / Offer */}
            <div className='image-overlay absolute w-full h-full top-0 flex items-end p-2 text-white font-bold text-md md:text-xl '>
                items at {item.caloriesPerServing}
            </div>
        </div>

        {/* Name */}
        <h3 className='mt-2 font-semibold text-lg'>
          {item.name}
        </h3>

        {/* Rating */}  
        <p className='text-sm text-gray-500'>
          {item.cuisine}. ⭐️ {item.rating}
        </p>

    </div>
  )
}

export default Card
