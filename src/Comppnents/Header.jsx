import React, { useState } from 'react'
import { RxCaretDown } from "react-icons/rx";

const Header = () => {

  const [toggle, setToggle] = useState(false)

  const showSideMenu = () =>{
    setToggle(true)
  }

  const hideShowMenu = () =>{
    setToggle(false)
  }

  return (
    <>
    <div className='black-overlay w-full h-full fixed duration-500' onClick={hideShowMenu} style={{
      opacity: toggle? 1: 0,
      visibility: toggle? "visible": 'hidden'
    }}>
      <div onClick={(e)=>{
        e.stopPropagation()
      }} className='w-[500px] bg-white h-full absolute transition-[left] duration-[400ms]'
      style={{
        left: toggle? "0%": "-100%"
      }}></div>
    </div>

    <header className='p-[15px] shadow-xl text-[#686b78]'>
      <div className='max-w-[1200px] mx-auto border border-red-500 flex items-center j'>
        <div className='w-[100px] border border-blue-300'>
          <img src="images/logo.png" alt="" className='w-full' />
        </div>
        <div className=''>
          <span className='font-black border-b-[3px] border-[black]'>Ratanada</span> Jodhpur, Rajasthan, India <RxCaretDown onClick={()=>showSideMenu()} fontSize={25} className='inline   text-[#fc8019] cursor-pointer' />
        </div>
      </div>
    </header>
    </>
  )
}

export default Header
