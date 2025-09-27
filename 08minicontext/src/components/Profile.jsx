import React , {useState} from 'react'
import { useContext } from 'react'
import userContext from '../context/userContext'

function Profile() {

    //data lena
    const {user} = useContext(userContext) //jo user context file may create kia tha wo lia, method nhi lena

    if (!user) return <div>please login</div>

    return  <div>welcome {user.username}</div> 
  }  //agar user hai to ye show krdo



export default Profile