import React, { useState } from 'react'
import { FaBars, FaXmark } from 'react-icons/fa6'

function Navbar() {
    const [showmenu, setshowmenu]= useState(false)
    return (
        <div className='shadow-md sticky top-0 z-50 backdrop-blue-3xl'>
            <div className='conatiner mx-auto px-6 sm:px-8 md:px-12 lg:px-24 '>
                <div className='flex justify-between items-center py-8'>
                    {/* logo */}
                    <div className='flex items-center text-2xl font-bold'>
                        <img className='w-12 h-12 ' src="./logo2.png" alt="Logo" />
                        <h1 className='text-primary '>
                            Fork&<span className='text-accent'>Flame</span>
                        </h1>
                    </div>
                    {/* nsv link (hidden on small screen) */}
                    <nav className='hidden md:flex items-center space-x-6 text-dark'>
                        <a className='font-bold hover:text-primary' href="#home">Home</a>
                        <a className='font-bold hover:text-primary' href="#about">About</a>
                        <a className='font-bold hover:text-primary' href="#menu">Menu</a>
                        <a className='font-bold hover:text-primary' href="#reservation">Reservation</a>
                        <a className='font-bold hover:text-primary' href="#contact">Contact</a>

                    </nav>
                    {/* mobile menu */}
                    <div className='md:hidden'>
                      {
                        showmenu ?
                        <FaXmark onClick={()=> setshowmenu(!showmenu)} className='text-xl cursor-pointer'/> :
                        <FaBars onClick={()=> setshowmenu(!showmenu)} className='text-xl cursor-pointer'/>

                    }
                    </div>

                </div>

            </div>
            {
                showmenu && (
                    <div className='md:hidden flex flex-col items-center space-y-6 py-20 h-screen'>
                         <a onClick={()=> setshowmenu(!showmenu)} className='font-bold hover:text-primary' href="#home">Home</a>
                        <a onClick={()=> setshowmenu(!showmenu)} className='font-bold hover:text-primary' href="#about">About</a>
                        <a onClick={()=> setshowmenu(!showmenu)} className='font-bold hover:text-primary' href="#menu">Menu</a>
                        <a onClick={()=> setshowmenu(!showmenu)} className='font-bold hover:text-primary' href="#reservation">Reservation</a>
                        <a onClick={()=> setshowmenu(!showmenu)} className='font-bold hover:text-primary' href="#contact">Contact</a>

                    </div>
                )
            }

        </div>
    )
}

export default Navbar
