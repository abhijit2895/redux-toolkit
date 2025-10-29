import React from 'react'
import { useDispatch, useSelector } from 'react-redux'

const Counter = () => {
    const count=useSelector(state=>state.count)
    console.log(count);
    
    const dispatch=useDispatch()

    function increment(){
        dispatch({type:"INCREMENT"})
    }
    function decrement(){
        dispatch({type:"DECREMENT"})
    }
    function reset(){
        dispatch({type:"RESET"})
    }
  return (
    <>
    <h1>Counter {count}</h1>
    <button onClick={increment}>+</button>
    <button onClick={decrement}>-</button>
    <button onClick={reset}>Reset</button>
      
    </>
  )
}

export default Counter
