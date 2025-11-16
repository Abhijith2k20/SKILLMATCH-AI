import React from 'react'
import '../styles/dashboard.css'
import logo2 from '../assets/logo2.png'


const Navbar = () => {
    return (
        <div>
            <nav style={{ height: "85px" }} class=" navbar navbar-expand-lg bg-white  shadow  ">
                <div class="container-fluid ms-5  mt-1">
                    <div className='d-flex align-items-center gap-2'>
                        <img  src={logo2} height='50' alt="" />
                        <div>
                            <h6 className='gradient-heading mb-0'>SkillMatch AI</h6>
                            <h4 className='text-muted small mt-0 mb-0'>Powered by AI</h4>
                        </div>
                    
                    </div>
                    
                    
                </div>
            </nav>
        </div>
    )
}
export default Navbar
