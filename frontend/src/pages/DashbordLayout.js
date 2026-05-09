import React from 'react'
import '../App.css'
import Sidebar from '../component/DashBord/Sidebar'
import { Outlet } from 'react-router-dom'
function DashbordLayout() {
  return (
    <div className="App">
        <div className="AppGlass">
            <Sidebar/>
            <Outlet/>
        </div>
    </div>
    )
}

export default DashbordLayout