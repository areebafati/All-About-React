import {React , useId} from 'react';


function Input({
    label, //to, from hai ye
    amount,
    
    onAmountChange,
    onCurrencyChange,
    currencyOption=[], //array hoga
 //jo select kregi currency
    selectCurrency = "usd", //default value
  
    amountDisable=false,  // we can use amountenable = false ,means by default kch b nh hogi 
    currencyDisable=false, //by default false hoga agr true krdo to disable krdega
    className = "", //user sai alag sai css lerhy k user ko kch or bh dkhana ho
}) {
    const amountInputId = useId();
   

    return (
        <div className={`bg-white p-3 rounded-lg text-sm flex  ${className}`} >
            <div className="w-1/2">
                <label  htmlFor={amountInputId} className="text-black/40 mb-2 inline-block"> 
                    {label}
                </label>
                <input
                    id={amountInputId} //bind kia label or input ko
                    
                    className="outline-none w-full bg-transparent py-1.5"
                    type="number"
                    placeholder="Amount"
                    disabled={amountDisable}
                    value={amount}
                    onChange={(e) => onAmountChange && onAmountChange(Number(e.target.value))} //its a checker k amount change hua to change kro , good practice! we use number bcz js kabhi kabhi string leleti hai or hmari vaue num mai hai
                />
            </div>
            <div className="w-1/2 flex flex-wrap justify-end text-right">
                <p className="text-black/40 mb-2 w-full">Currency Type</p>
                <select
                    className="rounded-lg px-1 py-1 bg-gray-100 cursor-pointer outline-none"
                    value={selectCurrency}
                    onChange={(e) => onCurrencyChange && onCurrencyChange(e.target.value)}
                    disabled={currencyDisable}
                >
                    
                        {currencyOption.map((currency) => (
                            <option key={currency} value={currency}>
                                {currency}
                            </option>
                        ))}
                       
                </select>
            </div>
        </div>
    );
}

export default Input;
//2 white box having all the featuures