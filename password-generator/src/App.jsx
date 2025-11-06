
import { useCallback, useEffect, useRef, useState } from 'react'
import './App.css'

function App() {
  
  const [length,setLength] = useState(8);
  const [numbersAllowed , setNumbersAllowed] = useState(false);
  const [uppercaseAllowed , setUpperCaseAllowed] = useState(false);
  const [lowercaseAllowed, setLowerCaseAllowed] = useState(false);
  const [charAllowed , setCharAllowed] = useState(false);
  const [password, setPassword] = useState('');

  const generatePassword =useCallback(()=>{
    let pass ="";
    let str = ""
    if(lowercaseAllowed) str+="abcdefghijklmnpoqrstuvwxyz"
    if(uppercaseAllowed) str+="ABCDEFGHIJKLMNOPQRSTUVWXYZ"
    if(numbersAllowed) str+="1234567890"
    if(charAllowed) str+="!@#$%^&*()_-+={}[]|:;'<>,.?/`~"


    for(let i=0; i<length ;i++){
          const char = Math.floor(Math.random()*str.length)
          pass += str.charAt(char);
    }
    setPassword(pass)
  },[length,numbersAllowed,charAllowed,uppercaseAllowed, lowercaseAllowed])


  useEffect(()=>{
    generatePassword()
  },[length,charAllowed,numbersAllowed,uppercaseAllowed, lowercaseAllowed])

  const passwordref = useRef(null)

  const copyPassword=(()=>{
    window.navigator.clipboard.writeText(password)
    passwordref.current.select()
  })

  return (
    <>
      <div className='w-full max-w-2xl mx-auto my-8 px-4 py-3 bg-gray-800 rounded-md shadow-lg text-orange-500'>
        
            <h1 className='text-center text-2xl text-white mb-4'>Password Generator</h1>

            <div className='flex mb-5 overflow-hidden rounded-lg shadow'>

                  <input
                  className='bg-white outline-none w-full px-3 py-1 rounded-l-md'
                  placeholder='password'
                  value={password} 
                  readOnly
                  type="text"
                  ref={passwordref} />

                  <button
                  className='bg-blue-600 text-white px-3 py-0.5 shrink-0 rounded-r-md  cursor-pointer'
                  onClick={copyPassword} 
                  >Copy</button>
            </div>


            <div className='flex text-sm gap-x-2 flex-col md:flex-row justify-center items-center overflow-hidden '>

              <div className='flex items-center  gap-x-1'>
                    <input 
                    type="range" 
                    name="" 
                    id=""
                    min={6}
                    max={100}
                    value={length}
                    className='cursor-pointer'
                    onChange={(e)=>setLength(e.target.value)}
                    />
                    <label >Length : {length}</label>
              </div>


               <div className='flex  items-center gap-x-1'>
                    <input 
                    type="checkbox" 
                    defaultChecked={numbersAllowed}
                    name="Numbers" 
                    id=""
                    className='cursor-pointer'
                    onChange={()=>{
                      setNumbersAllowed((prev)=> !prev)
                    }}
                    />
                    <label htmlFor='Numbers' >Numbers</label>
              </div>

              
               <div className='flex  items-center  gap-x-1'>
                    <input 
                    type="checkbox"
                    defaultChecked={charAllowed} 
                    name="Character" 
                    id=""
                    className='cursor-pointer'
                    onChange={()=>{
                      setCharAllowed((prev)=> !prev)
                    }}
                    />
                    <label htmlFor='Character' >Characters</label>
              </div>
              

               <div className='flex items-center  gap-x-1'>
                    <input 
                    type="checkbox"
                    defaultChecked={uppercaseAllowed} 
                    name="Character" 
                    id=""
                    className='cursor-pointer'
                    onChange={()=>{
                      setUpperCaseAllowed((prev)=> !prev)
                    }}
                    />
                    <label htmlFor='Character' >UpperCase</label>
              </div>

                 <div className='flex  items-center gap-x-1'>
                    <input 
                    type="checkbox"
                    defaultChecked={lowercaseAllowed} 
                    name="Character" 
                    id=""
                    className='cursor-pointer'
                    onChange={()=>{
                      setLowerCaseAllowed((prev)=> !prev)
                    }}
                    />
                    <label htmlFor='Character' >LowerCase</label>
              </div>

            </div>

      </div>
    </>
  )
}

export default App
