import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { decrement, increment } from '../featureSlice/biscuitSlice'
import { decrementC, incrementC } from '../featureSlice/cakeSlice'

const BiscuitCounter = () => {
    const biscuit=useSelector(state=>state.biscuit)
    const cake=useSelector(state=>state.cake)
    const dispatch=useDispatch()

  return (
    <>
    <h1>Biscuit count{biscuit}</h1>
    <button onClick={()=>{dispatch(increment())}}>+</button>
    <button onClick={()=>{dispatch(decrement())}}>-</button>

    
    <h1>Cake count{cake}</h1>
    <button onClick={()=>{dispatch(incrementC())}}>+</button>
    <button onClick={()=>{dispatch(decrementC())}}>-</button>
      
    </>
  )
}

export default BiscuitCounter
