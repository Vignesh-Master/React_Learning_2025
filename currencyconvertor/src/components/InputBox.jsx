import React, {  useId } from 'react'

function InputBox({
    label,
    amount,
    onAmountChange,
    onCurrencyChange,
    currencyOptions=[],
    selectedCurrency="usd",
    amountDisabled=false,
    currencyDisabled=false
}) 
{
        const id = useId();

  return (
     <div className='bg-white p-3 rounded-lg flex text-sm gap-2'>

        <div className='w-1/2 '>

            <label htmlFor={id}
            className='text-black/40 inline-block mb-2'
            >{label}</label>

            <input type="number"
            id={id}
            value={amount}
            className='bg-transparent  py-1.5 outline-none rounded-lg  w-full shadow-md text-center'
            onChange={(e)=>onAmountChange(Number(e.target.value))}
            disabled={amountDisabled}
            />
        </div>

        <div className='w-1/2 flex flex-wrap justify-end text-right '>
        <p className='text-black/80 w-full mb-2'>Currency Options:</p>
        <select
        value={selectedCurrency}
        onChange={(e)=>onCurrencyChange(e.target.value)}
        className='bg-transparent  py-1.5 outline-none rounded-lg w-full shadow-md text-center cursor-pointer'
        currencyDisabled
        
        >
        {currencyOptions.map((option) => (
            <option key={option} value={option}>
                {option}
            </option>
        ))}
        </select>
        </div>

     </div>
)
}

export default InputBox