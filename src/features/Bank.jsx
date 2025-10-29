import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { deposit, withdraw } from '../featureSlice/bankSlice'

const Bank = () => {
    const [amount,setAmount]=useState(0)
    const balance=useSelector(state=>state.bank.balance)
    const dispatch=useDispatch()
  return (
    <>
     <input type="number" value={amount} onChange={(e)=>{setAmount(Number(e.target.value))}} id="" />
     <h1>Current balance {balance}</h1>
     <button onClick={()=>{dispatch(withdraw(amount))}}>Withdraw</button>
     <button onClick={()=>{dispatch(deposit(amount))}}>Deposit</button>
      
    </>
  )
}

export default Bank
