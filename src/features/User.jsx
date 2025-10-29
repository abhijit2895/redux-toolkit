import { useEffect, useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { addUsers, fetchUsers } from "../featureSlice/userSlice"

const User = () => {
    const [user,setUser]=useState({
        name:'',
        email:""
    })

    const handleChange=(e)=>{
        const {name,value}=e.target
        setUser(prev=>({
            ...prev,
            [name]:value
        }))

    }
    const {users,loading,error}=useSelector(state=>state.users)
    const dispatch=useDispatch()

    useEffect(()=>{
        dispatch(fetchUsers())
    },[dispatch])

    const handleSubmit=(e)=>{
        e.preventDefault()
        if(!user.email || !user.name) return "Fields are mandatory",
        dispatch(addUsers({user}));
        setUser({})
    }

    if(loading) return <h1>Loading...</h1>
    if(error) return <h1>Error : {error}</h1>
  return (
    <>
    <form onSubmit={(e)=>{handleSubmit(e)}}>
    <input type="text" name="name"  onChange={(e)=>{handleChange(e)}}/>
    <input type="email" name="email" onChange={(e)=>{handleChange(e)}} />
    <button type="submit">Submit</button>
    </form>
      <ul>
        {
            users?.map(user=>
                <li key={user.id}>{user.name} - {user.email}</li>
            )
        }
      </ul>
      
    </>
  )
}

export default User
