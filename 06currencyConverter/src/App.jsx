import { useState } from 'react'
import { Input } from './components'
import useCurreencyInfo from './hooks/useCurreencyInfo'

import './App.css'


function App() {
  const [amount, setAmount]=useState(1);
  const [to, setTo] = useState("usd");
  const [from , setFrom] = useState("Rs");
  const [convertedAmount , setConvertedAmount] = useState(0)
  
  const currencyInfo = useCurreencyInfo(from) ; //jo b data milega wo currencyInfo mai ajayega , from ki value change hote hi api call hogi or data milega
  const options =Object.keys(currencyInfo) //jo b keys hongi wo array mai ajayengi , sari keys
  const swap = () => {
    setFrom(to);
    setTo(from);
    setConvertedAmount(amount);
    setAmount(convertedAmount);
  }

    const convert = () =>
    {
      setConvertedAmount(amount * currencyInfo[to]) //jo b amount hoga usko multiply krdo us currency ki value sai jo hmari api sai milegi, qk wo keys mai hai

  }


 return (
        <div
            className="w-full h-screen flex flex-wrap justify-center items-center bg-cover bg-no-repeat"
            style={{
                backgroundImage: `url('https://images.pexels.com/photos/3483098/pexels-photo-3483098.jpeg')`,
            }}
        >
            <div className="w-full">
                <div className="w-full max-w-md mx-auto border border-gray-60 rounded-lg p-5 backdrop-blur-sm bg-white/30">
                <div className='text-4xl text-center font-extrabold text-green-960'>Currency Converter <span className='text-green-700'>! </span></div>
                <br />
                    <form
                        onSubmit={(e) => {
                            e.preventDefault();
                            convert();
                           
                        }}
                    >
                        <div className="w-full mb-1">
                            <Input
                                label="From"
                                amount= {amount}
                                currencyOption={options}
                                onCurrencyChange={(currency) => setFrom(currency)}
                                selectCurrency={from}
                                onAmountChange={(amount) => setAmount(amount)}
                                
                            />
                        </div>
                        <div className="relative w-full h-0.5">
                            <button
                                type="button"
                                className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 border-2 border-white rounded-md bg-green-600 text-white px-2 py-0.5  hover:bg-green-950 transition-colors cursor-pointer  "
                                onClick={swap}
                            >
                                swap
                            </button>
                        </div>
                        <div className="w-full mt-1 mb-4">
                            <Input
                                label="To"
                    
                                amount= {convertedAmount}
                                currencyOption={options}
                                onCurrencyChange={(currency) => setTo(currency)}
                                selectCurrency={to}
                                amountDisable={true}  // we can use amountenable = false ,means by default kch b nh hogi
                                
                            />
                        </div>
                        <button type="submit" className="w-full bg-green-700 text-white px-4 py-3 rounded-lg hover:bg-green-950 transition-colors cursor-pointer">
                            Convert  {from} to {to}
                        </button>
                    </form>
                </div>
            </div>
        </div>
 );
}


export default App
