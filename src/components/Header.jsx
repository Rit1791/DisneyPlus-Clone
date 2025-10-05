import React, { useState } from 'react'
import logo from "./../assets/Images/DisneyPlus2.png"
import user from "./../assets/Images/user.jpeg"
import { HiHome, HiMagnifyingGlass, HiStar, HiPlayCircle, HiTv } from "react-icons/hi2"
import { HiPlus, HiDotsVertical } from "react-icons/hi"
import HeaderItem from './HeaderItem'

function Header() {

    const [toggle,setToggle]=useState(false)

    const menu = [{
        name: "HOME",
        icon: HiHome
    }, {
        name: "SEARCH",
        icon: HiMagnifyingGlass
    }, {
        name: "WATCH LIST",
        icon: HiPlus
    }, {
        name: "ORIGINALS",
        icon: HiStar
    }, {
        name: "MOVIES",
        icon: HiPlayCircle
    }, {
        name: "SERIES",
        icon: HiTv
    },]



    return (


        <div className='flex flex-row items-center justify-between p-5'>
            <div className='flex items-center gap-8'>
                <img src={logo} className='w-[80px] md:w-[115px]' alt="" />
                <div className='hidden md:flex gap-8'>
                    {
                        menu.map((item) => (
                            <HeaderItem name={item.name} Icon={item.icon}></HeaderItem>
                        ))
                    }
                </div>
                <div className='flex md:hidden gap-5'>
                    {
                        menu.map((item, index) => index < 3 && (
                            <HeaderItem name={""} Icon={item.icon}></HeaderItem>
                        ))
                    }
                    <div className='md:hidden' onClick={()=>setToggle(!toggle)} >
                        <HeaderItem name={""} Icon={HiDotsVertical}></HeaderItem>
                        {toggle && <div className='absolute mt-3 bg-[#121212] border-[1px] p-3 border-gray-700 px-5 py-3'> 
                            {
                                menu.map((item, index) => index > 2 && (
                                    <HeaderItem name={item.name} Icon={item.icon}></HeaderItem>
                                ))
                            }
                        </div>}
                    </div>
                </div>
            </div>
            <img src={user} alt="" className='w-[40px] rounded-full' />
        </div>
    )
}

export default Header