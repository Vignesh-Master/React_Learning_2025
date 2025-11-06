import { useState } from "react";
import useCurrencyInfo from "./hooks/UseCurrencyInfo"
import InputBox from "./components/InputBox";
import PacmanLoader    from "react-spinners/PacmanLoader";




function App() {


  const[amount,setAmount]=useState(0);
  const[from,setFrom]=useState("usd");
  const[to,setTo]=useState("inr");
  const[convertedAmount,setConvertedAmount]=useState(0);


  
  const {data: currencyInfo,loading} = useCurrencyInfo(from,to);
  const currencies = Object.keys(currencyInfo);
  
  // console.log(currencies);

  const swap= ()=>{
    setFrom(to)
    setTo(from)
    setAmount(convertedAmount)
    setConvertedAmount(amount)
  }

  const convert=()=>{
    setConvertedAmount(amount*currencyInfo[to])
  }
  
  if(loading){
    return(
      <div className="flex justify-center items-center h-screen bg-gray-100">
      <PacmanLoader   
        color="#1d4ed8"   // blue color
        loading={loading}
        size={50}        // spinner size
        aria-label="Loading Spinner"
        data-testid="loader"
      />
    </div>
    )
  }
  return (
    <div className="w-full h-screen flex flex-wrap justify-center items-center bg-cover bg-no-repeat"
    style={{backgroundImage:`url(https://images.pexels.com/photos/259132/pexels-photo-259132.jpeg)`}}>
      {/* https://images.pexels.com/photos/6465163/pexels-photo-6465163.jpeg  indian currency bg image */}

      <div className="w-full">

        <div className="w-full max-w-lg mx-auto border border-gray-50 rounded-lg p-5 backdrop-blur-sm bg-white/30 ">
          <h1 className="text-6xl uppercase font-bold text-center mb-4 bg-cover bg-no-repeat bg-clip-text text-transparent "
          style={{backgroundImage:`url(https://images.pexels.com/photos/15854584/pexels-photo-15854584.jpeg) `}}>Currency Converter</h1>

          <form onSubmit={
            (e)=>{
              e.preventDefault();
              convert();
            }
          }>
            <div className="w-full mb-1">
              <InputBox 
              label="From"
              amount={amount}
              onAmountChange={(amount)=>setAmount(amount)}
              selectedCurrency={from}
              currencyOptions={currencies}
              onCurrencyChange={(currency)=>setFrom(currency)}>
              </InputBox>
              
            </div>
            <div className="relative w-full h-1.5 mt-4">
              <button className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 text-white bg-blue-700 rounded-md px-3 py-1.5 hover:bg-blue-800 transition duration-200 cursor-pointer"
              onClick={swap}>Swap</button>
            </div>

            <div className="w-full mb-1">
              <InputBox
              label="To"
              amount={convertedAmount}
              onAmountChange={(amount)=>setConvertedAmount(amount)}
              selectedCurrency={to}
              currencyOptions={currencies}
              onCurrencyChange={(currency)=>setTo(currency)}
              amountDisabled>
              </InputBox>

            </div>

            <div className="w-full flex justify-center items-center mt-2">
              <button className="px-3 bg-blue-700 hover:bg-blue-800 transition-all duration-200 rounded-lg py-1.5 text-white text-md cursor-pointer">Convert {from.toUpperCase()} to {to.toUpperCase()}</button>
            </div>
          </form>
        </div>

      </div>

    </div>
  )
}

export default App
