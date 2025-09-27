import React, { use } from 'react'
import { useParams } from 'react-router'

function UserPath() {
    const {id} = useParams(); 
  return (
    <div className='bg-yellow-500 text-3xl text-center p-4'>User Path {id}</div>
  )
}

export default UserPath