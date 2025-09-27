
import './App.css'
import { Cards } from './Cards'

function App() {
//   let myObject = {
//   name: "Areeba",
//   age: "20",
// }
//   let newArray= [1,2,3,4];np
 
  return (
    <>
    <h1 className='w-full bg-red-500 p-4 text-black rounded-xl text-center mb-4 '>hello </h1>
    <Cards  username="areeba" priceText="million" />
    <Cards  username="daniya"  />
     
 
    </>
  )
}

export default App
