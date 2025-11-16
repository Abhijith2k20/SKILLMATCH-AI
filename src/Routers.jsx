import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Hompage from './Pages/hompage.jsx'
import Dashbord from './Pages/dashbord.jsx'
import Dataprovider from './Pages/dataprovider.jsx'



const Routers = () => {
    return (
        <Dataprovider>
            <BrowserRouter>
                <Routes>
                    <Route path={'/'} element={<Hompage />}></Route>
                    <Route path={'/dashboard'} element={<Dashbord />}></Route>
                </Routes>
            </BrowserRouter>
        </Dataprovider>

    )
}

export default Routers
