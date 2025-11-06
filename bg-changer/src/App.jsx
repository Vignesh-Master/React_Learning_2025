
import { useState } from 'react'
import './App.css'

function App() {
 
  const [color,setColor]=useState('#F5D2D2');
  return (
    <>
      <div className='w-full h-screen ' style={{backgroundColor: color}}>

        <div className='fixed bottom-13 inset-x-0 px-2 flex flex-wrap justify-center '>
          <div className='flex flex-wrap bg-white rounded-3xl px-3 py-2 gap-3 shadow-lg justify-center'>

              <button
              onClick={()=> setColor('red')}
              className=' outline-none text-black shadow-xl rounded-full px-4 py-1  font-normal cursor-pointer hover:scale-110 
' style={{backgroundColor:"red"}}>Red</button>
               <button
               onClick={()=> setColor('blue')}
               className=' outline-none text-black shadow-xl rounded-full px-4 py-1 font-normal cursor-pointer
hover:scale-110' style={{backgroundColor:"blue"}}>Blue</button>
                <button 
                onClick={()=> setColor('green')}
                className=' outline-none text-black shadow-xl rounded-full px-4 py-1 font-normal cursor-pointer
hover:scale-110' style={{backgroundColor:"green"}}>Green</button>
          </div>
        </div>

      </div>
    </>
  )
}

export default App
