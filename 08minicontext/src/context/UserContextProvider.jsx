import React, { useState } from "react";
import userContext from "./userContext";

const UserContextProvider= ({children}) => {
const [user, setUser] = useState(null)   //data dia hai



    return(
        //   wrap krdia children ko, onject pass kia usmay koi bh data deskty hain
        <userContext.Provider value={{user,setUser}}>    
        {children}
        
        </userContext.Provider>


    )

}

export default UserContextProvider;