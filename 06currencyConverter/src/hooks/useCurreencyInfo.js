import {useEffect, useState} from "react"


function useCurreencyInfo(currency){
    const [data, setData] = useState({})
    useEffect(() => {
        fetch(`https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${currency}.json`)
        .then((res) => res.json())
        .then((res) => setData(res[currency]))
        console.log(data);
    }, [currency])
    console.log(data);
    return data


}
export default useCurreencyInfo;  //to use this hook in any component, import it and call it like a function with argument currency like useCurrencyInfo("usd") , jo bhi data milega wo return hoga
// we use this to set 
    
