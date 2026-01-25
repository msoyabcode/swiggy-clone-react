import React, { useEffect, useState } from 'react'
import { FaArrowRight, FaArrowLeft } from "react-icons/fa6";

const Category = () => {

  const [slide, setSlide] = useState(0)
  const [category, setCategory] = useState([])


  const fetchCategory = async () => {
  const res = await fetch("https://www.themealdb.com/api/json/v1/1/categories.php");
  const data = await res.json();
  setCategory(data.categories);
};

  useEffect(()=>{
    fetchCategory()
  },[])


  const nextSlide = () =>{
   if(category.length-8===slide){
    return false
   }
    setSlide(slide + 3)
    
  }

  const prevSlide = () =>{
    if(slide===0){
      return false
    }
    setSlide(slide - 3)
  }
  return (
    <div className='max-w-[1200px] mx-auto  '>
        <div className=' flex my-3  '>
            <div className='text-[25px] font-bold'>What's on your mind?</div>
            <div className='flex gap-3 ml-auto '>
                <div onClick={prevSlide} className='w-[30px] h-[30px] bg-[#e2e2e7] rounded-full flex items-center justify-center cursor-pointer'><FaArrowLeft /></div>
                <div onClick={nextSlide}  className='w-[30px] h-[30px] bg-[#e2e2e7] rounded-full flex items-center justify-center cursor-pointer'><FaArrowRight /></div>
            </div>
        </div>

        <div className='flex overflow-hidden   '>
          {category.map((cat, index)=>{
            return <div style={{
              transform: `translateX(-${slide * 100}%)`
            }}  key={index} className=' w-[150px] shrink-0 text-center duration-500'>
              <img src={cat.strCategoryThumb} alt={cat.strCategory} />
              <p>{cat.strCategory}</p>
            </div>
          })}
        </div>
        <hr className='my-6 border-gray-200' />
    </div>

    
    
  )
}

export default Category
