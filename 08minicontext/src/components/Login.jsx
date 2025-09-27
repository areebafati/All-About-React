import   {useState , useContext} from "react";
import React from 'react'
import userContext from "../context/userContext";

function Login() {

    //data bhjnay ki baat
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    const {setUser}  = useContext(userContext) //usercontext file say data lia, setuser is a function defined in contextprovider


    const handleSubmit= (e) =>{
        e.preventDefault(); //url k thriugh value idhr udhr na jaye
        setUser({username, password})
        

    }
  return (
    <div>
        <h2>Login</h2>
        <input type="text" 
        value={username} //hmny value dedi
        onChange={(e)=> setUsername(e.target.value) }  //jab username change ho , yani e event perform ho to us value ko targt krlo
        placeholder="username" />
        {" "}
        <input type="text"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="password" />
        <button onClick={handleSubmit}>Submit</button>
    </div>
  )
}

export default Login