import { useState } from 'react'

import './App.css'

function App() {
  const [color, setColor]= useState("yellow")
 
  return (
    <>
    <div className='w-full h-screen duration-200' style={{backgroundColor: color}}></div>
    <div className='fixed flex flex-wrap bottom-2 inset-x-0 px-125 text-center '>
      <div className='flex flex-wrap justify-center gap-2 shadow-lg  px-2 py-3 rounded-xl bg-white'>
      <button onClick={()=>setColor("red")} className='outline-none px-6 py-2 rounded-lg text-white cursor-pointer' style={{backgroundColor:"red"}}>red</button>
       <button  onClick={()=>setColor("purple")}className='outline-none px-6 py-2 rounded-lg text-white cursor-pointer' style={{backgroundColor:"purple"}}>purple</button>
        <button  onClick={()=>setColor("pink")}className='outline-none px-6 py-2 rounded-lg text-white cursor-pointer' style={{backgroundColor:"pink"}}>pink</button>
         <button onClick={()=>setColor("green")}className='outline-none px-6 py-2 rounded-lg text-white cursor-pointer' style={{backgroundColor:"green"}}>green</button>
          <button onClick={()=>setColor("blue")}className='outline-none px-6  py-2 rounded-lg text-white cursor-pointer' style={{backgroundColor:"blue"}}>blue</button>
           <button onClick={()=>setColor("black")}className='outline-none px-6  py-2 rounded-lg text-white cursor-pointer' style={{backgroundColor:"black"}}>black</button>

      </div>
    </div>
     
    </>
  )
}

export default App
