import { Link ,NavLink} from "react-router-dom"
import { useState } from "react"
function Header() {
    const[open,setOpen]=useState(false);
  return (
    <header className="sticky z-50 top-0 shadow bg-white">
        <nav className=" border-gray-200 px-4 lg:px-6 py-3">
            <div className="flex flex-wrap justify-between items-center mx-auto max-w-7xl">

                {/* logo */}
                 <Link to="/" className="flex items-center">
                        <img src="https://alexharkness.com/wp-content/uploads/2020/06/logo-2.png" alt="" 
                        className="mr-3 h-9 lg:h-12"/>
                    </Link>
            
                <button
                 onClick={()=>setOpen(!open)}
                              className="lg:hidden inline-flex items-center p-2 text-gray-700 hover:text-black focus:outline-none">  

                 {open ?(
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
  <path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12" />
</svg>



                 ):(
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
  <path stroke-linecap="round" stroke-linejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
</svg>


                 )}
                </button>

                 <div className="hidden lg:flex lg:items-center  lg:space-x-8">
                    <NavLink to='/' className={({isActive})=>
                    `py-2 font-medium transition-all duration-200 ${isActive ? 'text-orange-500 font-semibold': 'text-gray-700 hover:text-orange-500'}`
                    }>
                        Home
                    </NavLink>

                     <NavLink to='/about' className={({isActive})=>
                    `py-2 font-medium transition-all duration-200 ${isActive ? 'text-orange-500 font-semibold': 'text-gray-700 hover:text-orange-500'}`
                    }>
                        About
                    </NavLink>


                     <NavLink to='/contact' className={({isActive})=>
                    `py-2 font-medium transition-all duration-200 ${isActive ? 'text-orange-500 font-semibold': 'text-gray-700 hover:text-orange-500'}`
                    }>
                        Contact
                    </NavLink>

                     <NavLink to='/github' className={({isActive})=>
                    `py-2 font-medium transition-all duration-200 ${isActive ? 'text-orange-500 font-semibold': 'text-gray-700 hover:text-orange-500'}`
                    }>
                        Github
                    </NavLink>


                    <Link to='/login' className="px-4 py-2 rounded-md text-gray-900 hover:bg-black hover:text-white border font-medium hover:font-semibold transition">
                        Login
                    </Link>
                    <Link to='/signup' className="px-4 py-2 rounded-md bg-orange-500 text-white border font-medium hover:font-semibold hover:bg-orange-600 transition">
                        Sign Up
                    </Link>
                    
                    

                 </div>

               
                    
             
            </div>
            {open && (
                <div className="lg:hidden flex flex-col space-y-3 pt-3 pb-4 mt-3 border-t border-gray-200">
                     <NavLink
              to="/"
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `block py-2 text-center ${
                  isActive
                    ? "text-orange-500 font-semibold"
                    : "text-gray-700 hover:text-orange-500"
                }`
              }
            >
              Home
            </NavLink>
                    
                     <NavLink to='/about'   onClick={() => setOpen(false)}
                className={({isActive})=>
                    `py-2 font-medium transition-all duration-200 text-center  ${isActive ? 'text-orange-500 font-semibold': 'text-gray-700 hover:text-orange-500'}`
                    }>
                        About
                    </NavLink>


                     <NavLink to='/contact'   onClick={() => setOpen(false)} className={({isActive})=>
                    `py-2 font-medium transition-all duration-200 text-center  ${isActive ? 'text-orange-500 font-semibold': 'text-gray-700 hover:text-orange-500'}`
                    }>
                        Contact
                    </NavLink>

                     <NavLink to='/github'   onClick={() => setOpen(false)} className={({isActive})=>
                    `py-2 font-medium transition-all duration-200 text-center ${isActive ? 'text-orange-500 font-semibold': 'text-gray-700 hover:text-orange-500'}`
                    }>
                        Github
                    </NavLink>

                    <div className="flex justify-center space-x-3 mt-3">
                    <Link to='/login' onClick={() => setOpen(false)} className="px-4 py-2 rounded-md text-gray-900 hover:bg-black hover:text-white border font-medium hover:font-semibold transition">
                        Login
                    </Link>
                    <Link to='/signup' onClick={() => setOpen(false)} className="px-4 py-2 rounded-md bg-orange-500 text-white border font-medium hover:font-semibold hover:bg-orange-600 transition">
                        Sign Up
                    </Link> 
                    </div>
                </div>
            )}
        </nav> 
    </header>
  )
}

export default Header