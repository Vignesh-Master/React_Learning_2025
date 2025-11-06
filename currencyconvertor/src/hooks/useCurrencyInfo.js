import { useEffect, useState } from "react"


function useCurrencyInfo(currency,to) {
    const [data,setData] = useState({});
    const [loading,setLoading] = useState(true);

  

    useEffect(()=>{
        setLoading(true);
        fetch(`https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${currency}.json`)
        .then((res)=>res.json())
        .then((res)=> {
          setData(res[currency])
setTimeout(() => setLoading(false), 500);
        })
        
},[currency,to]);

    // console.log(data);
    
    return {data,loading};
}

export default useCurrencyInfo;