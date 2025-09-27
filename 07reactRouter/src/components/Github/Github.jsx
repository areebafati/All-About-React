import React, { use } from 'react'
import { useEffect , useState} from 'react'
import { useLoaderData } from 'react-router';

function Github() {

    const data= useLoaderData();  //data ko access krne k liye

    //show in ui
    // const [data, setData] =useState([])

    //work when this component load

//     useEffect(() => {
//     fetch("https://api.github.com/users/areebafati")
//       .then((response) => response.json()) //response is in string so convert it into json
//       .then((data) => {
//         console.log(data);
//         setData(data);
//       });
//   }, []);

    
  return (
    <>
    <div className='text-3xl p-4 bg-pink-500 text-white text-center'>Github Followers: {data.followers}
        <img src={data.avatar_url} alt="Git Picture" width={300} />
    </div>

   </>
  
    
  )
}

export default Github

//we should make another file for loader, but abhi krlo
export const GithubInfoLoader = async() => {
    const response = await fetch('https://api.github.com/users/areebafati')
    return response.json()
}
