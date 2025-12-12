import React, { useEffect, useState } from 'react'
import Header from './Header'
import { Outlet } from 'react-router-dom'
import UserContext from '../utils/UserContext'
import { Provider } from 'react-redux'
import appStore from '../utils/appStore'

const Layout = () => {
 const [username,setUserName] = useState()
  useEffect(()=>{
 const data = {
  name:"Anuj"
 }
setUserName(data.name)

  },[])
  return (
    <UserContext.Provider  value={{userloggedin:username,setUserName}}>
<Provider store={appStore}>

    <div>
      <Header/>
      <main className='pt-24'>
        <Outlet/>
      </main>
    </div>
</Provider>
    </UserContext.Provider>

  )
}

export default Layout
