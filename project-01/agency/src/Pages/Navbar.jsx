
import React, { useEffect, useState } from 'react'
import logo from "../assets/logos.jpg";
import {Link} from 'react-scroll';
import { FaXmark } from "react-icons/fa6";
import { FaBars } from "react-icons/fa6";



const Navbar = () => {
    const[isMenuOpen, setIsMenuOpen] = useState(false);
    const [isSticky, setIsSticky] = useState(false);

    const toggle = ()=>{
        setIsMenuOpen(!isMenuOpen)
    }

    useEffect(()=>{
        const handleScroll = ()=>{
            if(window.scrollY > 100){
                setIsSticky(true)
            }
            else{
                setIsSticky(false);
            }
        }

        window.addEventListener('scroll',handleScroll);
        return(
            window.addEventListener('scroll',handleScroll)
        )
    })

    const navItems = [{link:"Home",path:'home'},
                      {link:"Features",path:'features'},
                      {link:"Community",path:'community'},
                      {link:"Blog",path:'blog'},
                      {link:"Pricing",path:'pricing'},
    ]



  return (
        <header className='w-full bg-white  fixed top-0 left-0 right-0'>
            <nav className={`px-4 lg:px-14 py-4 ${isSticky ? "sticky top-0 left-0 right-0 border-b/70 bg-white duration-300":""}`}>
                <div className='flex items-center justify-between gap-8 text-base my-2'>
                    <a href="#" className=' text-xl md:text-2xl font-bold flex items-center space-x-1'><img src={logo} alt="" className='inline-block w-10 lg:w-15 items-center rounded-full '/>
                    <span className='text-gray-700'>Nexcent</span></a>



                    <ul className='md:flex space-x-12 hidden '>
                        {
                            navItems.map(({link,path})=>
                                    <Link to={path} spy={true} smooth={true} offset={-100} duration={300}  key={path} className='hover:text-indigo-500 text-gray-900 text-base block cursor-pointer first:font-medium '>{link}</Link>)
                        }
                    </ul>


                    <div className='hidden lg:flex space-x-12 items-center'>
                        <a href="" className='text-indigo-600 hidden lg:flex items-center hover:text-indigo-900 font-semibold'>Login</a>
                        <button className='bg-indigo-500 px-4 py-2 rounded text-white cursor-pointer transition-all duration-300 hover:scale-105 hover:font-medium'>Sign Up</button>
                    </div>


                    <div className='md:hidden'>
                        <button className='focus:outline-none flex items-center' onClick={toggle}>
                            {
                                isMenuOpen ? (<FaXmark className='w-6 h-6 '/>) : (<FaBars className='w-6 h-6 '/>)
                            }
                        </button>
                    </div>

                </div >
                      
                <div className= {`bg-indigo-500 rounded m-3 space-y-4 px-4 mt-16 py-7 ${isMenuOpen? "block fixed top-0 right-0 left-0":"hidden"}`}>
                       {
                            navItems.map(({link,path})=>
                                    <Link to={path} spy={true} smooth={true} offset={-100} duration={300}  key={path} className='hover:text-indigo-500 text-white text-base block cursor-pointer first:font-medium '>{link}</Link>)
                        }
                </div>
            </nav>
        </header>
  )
}

export default Navbar