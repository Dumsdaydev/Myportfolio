import React, { useState, useRef } from 'react'
import './Navbar.css'
import logo from '../../assets/logo.png'
import AnchorLink from 'react-anchor-link-smooth-scroll'
import { FaBars, FaTimes } from 'react-icons/fa'

const Navbar = () => {
  const [menu, setMenu] = useState('home')
  const [isOpen, setIsOpen] = useState(false)
  const menuRef = useRef()

  const toggleMenu = () => {
    setIsOpen(!isOpen)
    if (!isOpen) {
      menuRef.current.style.right = '0'
    } else {
      menuRef.current.style.right = '-350px'
    }
  }

  const handleClick = (section) => {
    setMenu(section)
    setIsOpen(false)
    menuRef.current.style.right = '-350px'
  }

  return (
    <nav className="navbar">
      <div className="nav-content">
        <img src={logo} alt="logo" className="nav-logo" />

        <div className="nav-toggle" onClick={toggleMenu}>
          {isOpen ? <FaTimes /> : <FaBars />}
        </div>

        <ul ref={menuRef} className={`nav-menu ${isOpen ? 'open' : ''}`}>
          {['home', 'about', 'services', 'projects', 'work', 'contact'].map((item) => (
            <li key={item} onClick={() => handleClick(item)}>
              <AnchorLink
                className="anchor-link"
                offset={50}
                href={`#${item}`}
              >
                <p className={menu === item ? 'active' : ''}>
                  {item.charAt(0).toUpperCase() + item.slice(1)}
                </p>
              </AnchorLink>
            </li>
          ))}
        </ul>

        <div className="nav-connect">
          <AnchorLink className="anchor-link" offset={50} href="#contact">
            Connect With Me
          </AnchorLink>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
