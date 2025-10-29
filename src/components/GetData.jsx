import  { useEffect, useState } from 'react'
import { api } from '../config/axiosInstance'

const GetData = () => {
    const [res,setRes]=useState([])
    const [loading,setLoading]=useState(false)
async function getData(){
    setLoading(true)
    const response=await api.get('/users')
    
    try{
        setRes(response.data)
        setLoading(false)
    
    }catch(error){
        console.log("Error message",error.message);
        setLoading(false)
        

    }
}

useEffect(()=>{
    getData()
    

},[])
  return (
    <div>
        <ul>
            {
               loading?<p>Loading...</p>: res?.map(data=>
                    <div key={data.id}>
                        
                    <li>{data.name}</li>
                    <li>{data.id}</li>
                    <li>{data.email}</li>
                    </div>
                )
            }
        </ul>
      
    </div>
  )
}

export default GetData
