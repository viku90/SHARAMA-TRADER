import axios from './api/apiconfig'
import React, { useEffect } from 'react'
import Mainroutes from './routes/Mainroutes'
import Navbar from './components/Navbar'
import { asynclogininfouser } from './store/actions/userAction'
import { useDispatch } from 'react-redux'
import { asycloadproduct } from './store/actions/productAction'

const App = () => {
const dispatch = useDispatch();
 useEffect(()=> {
  dispatch(asynclogininfouser())
  dispatch(asycloadproduct())
 },[])
  return (
    <div>
      <Navbar />
      <Mainroutes />
    </div>
  )
}

export default App