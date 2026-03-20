import React from 'react'
import {Link, NavLink} from 'react-router-dom'

function NavBar() {
  return (
    <div>
        <nav className="navbar">
            <h2 className="logo">🎓 Teen Learning Hub</h2>
            <div className="links">
                {/* <Link to='/'>Home</Link>
                <Link to='/courses'>Courses</Link>
                <Link to='/profile'>Profile</Link> */}
                <NavLink to='/' className={({isActive})=> isActive ? 'active': ''}>
                  Home
                </NavLink>
                <NavLink to='/courses' className={({isActive})=> isActive ? 'active': ''}>
                  Courses
                </NavLink>
                <NavLink to='/profile' className={({isActive})=> isActive ? 'active': ''}>
                  Profile
                </NavLink>
            </div>
        </nav>
    </div>
  )
}

export default NavBar