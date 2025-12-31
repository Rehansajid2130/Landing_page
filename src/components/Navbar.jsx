import React from 'react'
import NavImg from "../assets/nikilogo.png";
import "./Navbar.css";


const Navbar = () => {
  return (
    <div className="Header_container">
    <div className="NavImg">
      <img src={NavImg} alt="log" className="Img_setting" />
    </div>
    <div className="list_menu">
      <ul>
        <li href="#">MENU</li>
        <li href="#">LOCATION</li>
        <li href="#">ABOUT</li>
        <li href="#">CONTACT</li>
      </ul>
    </div>
    <div className="login_btn">
      <button>Login</button>
    </div>
  </div>

  )
}

export default Navbar