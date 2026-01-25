import React, { useState } from 'react'
import { RxCaretDown } from "react-icons/rx";
import { IoIosSearch } from "react-icons/io";
import { CiDiscount1 } from "react-icons/ci";

const Header = () => {

  const [toggle, setToggle] = useState(false)

  const showSideMenu = () =>{
    setToggle(true)
  }

  const hideShowMenu = () =>{
    setToggle(false)
  }

  const link = [
    {
      icon: <IoIosSearch/>,
      name: "Search"
    },
    {
      icon:  <CiDiscount1/>,
      name: "Offer",
      sup: "New"
      
    },
    {
      icon: "",
      name: "Help"
    },
    {
      icon: "",
      name: "Sign in"
    },
    {
      icon: "",
      name: "Cart"
    }
  
  ]

  return (
    <>
    <div className='black-overlay w-full h-full fixed duration-500' onClick={hideShowMenu} style={{
      opacity: toggle? 1: 0,
      visibility: toggle? "visible": 'hidden',
      zIndex: 999999999
    }}>
      <div onClick={(e)=>{
        e.stopPropagation()
      }} className='w-[500px] bg-white h-full absolute transition-[left] duration-[400ms]'
      style={{
        left: toggle? "0%": "-100%"
      }}></div>
    </div>

    <header className='p-[15px] shadow-xl text-[#686b78] sticky top-0 bg-white z-[9999]'>
      <div className='max-w-[1200px] mx-auto flex items-center j'>
        <div className='w-[100px] '>
          <img src="images/logo.png" alt="" className='w-full' />
        </div>
        <div className=''>
          <span className='font-black border-b-[3px] border-[black]'>Ratanada</span> Jodhpur, Rajasthan, India <RxCaretDown onClick={()=>showSideMenu()} fontSize={25} className='inline   text-[#fc8019] cursor-pointer' />
        </div>

        <nav className='hidden md:flex list-none gap-5 ml-auto font-semibold text-[18px]'>
         
          {link.map((linkname, index)=>{
            return <li key={index} className='flex gap-2 items-center cursor-pointer hover:text-[#fc8019]'>
              {linkname.icon}
              {linkname.name}
              <sup>{linkname.sup}</sup>
            </li>
          })}
         
        </nav>

      </div>
    </header>
    </>
  )
}

export default Header
