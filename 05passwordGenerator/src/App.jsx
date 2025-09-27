import { useState,useCallback, useEffect, useRef } from 'react'
import './App.css'

function App() {
  const [length, setLength]=useState(10);
  const [numAllowed, setNumAllowed]=useState(false);
  const [charAllowed,setCharAllowed]=useState(false);
  const[password, setPassword]=useState("");
  const [copied, setCopied] = useState(false);

  // let copied =() => {
  //   console.log("Password copied to clipboard!");

  // }

  //useref hook (kisi bh element ko lekr usk sath manipulaion krksty yani copy hua clip board mai to user o show krwaya)
  const passwordRef = useRef(null);      


  const passwordGenerator = useCallback( () => {
    let pass = "";
    let str ="abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
    if (numAllowed) str += "0123456789";
    if (charAllowed) str += "!@#$%^&*()_+[]{}|;:,.<>?";
    
    for (let i=1; i<=length; i++){
      let char= Math.floor(Math.random()* str.length);  //math.rmaiandom*strin ..... gives in deciaml so we use floor
      pass += str.charAt(char)
      }
      setPassword(pass);

  }, [length,  numAllowed, charAllowed,setPassword]) //callback  optimize horha hai, setpassword ko cache mai rkho , run krny ka kam nh h, sirf pass rkhty to bar bar pass change hota rehta reremnder

//just to optimize we use use callback , curly bracket mai jis pr dependencies hain unko pass krna hai, han ye pass pr depenf krrha, empty b krskty hn
  const copyPasswordToClipboard= useCallback((
  ) => {  
    passwordRef.current?.select(); //select the input field
    passwordRef.current?.setSelectionRange(0,99) //us range mai value select hogi
    window.navigator.clipboard.writeText(password);
    setCopied(true); // Set copied state to true

  // Reset it back to false after 2 seconds
  setTimeout(() => {
    setCopied(false);
  }, 5000);}, [password])


  //useeffect to call passwordGenerator when dependencies change, [] is k andr jo jo cher dia to wapis run hoga
  useEffect(()=>{
    passwordGenerator();
  }, [length, numAllowed, charAllowed, setPassword])



  return (
    <>
    <h1  className='text-4xl text-capitalize text-white pt-8 text-center font-bold'><span className='text-red-400'>P</span>ASSWORD <span className='text-green-400'>G</span>ENERATOR <span className='text-green-400'>!</span></h1>
    

    <div className='w-full max-w-md mx-auto mt-10  bg-gray-500 rounded-lg shadow-lg my-8 px-4 py-3 text-black-500'>
      

      <input type="text" 
      placeholder='password'
      className='outline-none w-full py-1 px-3 rounded-lg '
      value={password}
      readOnly 
      //useref to focus on input
      ref={passwordRef}
        />
    
      <button onClick= {copyPasswordToClipboard} className='bg-blue-500 text-white px-4 py-2 rounded-lg mt-4 hover:bg-green-600 cursor-pointer mx-80 '>{copied ? "Copied!" : "Copy"}</button>
      <div className='flex text-sm gap-x-2'>
        <div className='flex items-center gap-x-1 mt-5 mb-5'>
          <input type="range"
            min={8}
            max={100}
            value={length}
            className='cursor-pointer'
            onChange={(e) => {setLength(e.target.value)}}
             />
             <label >LENGTH: {length}</label>
        <div className='flex items-center gap-x-1'>
          <input type="checkbox"
          defaultChecked={numAllowed}
          id='numberInput'
          onChange={()=>{
              setNumAllowed((prev) => !prev)
          }}
             />
            <label >Numbers</label>

        </div>

          <div className='flex items-center gap-x-1'>
          <input type="checkbox"
          defaultChecked={charAllowed}
          id='charInput'
          onChange={()=>{
              setCharAllowed((prev) => !prev)
          }}
             />
            <label >Characters</label>

        </div>





        </div>
      </div>
     
    </div>
    
    </>
  )
}

export default App
