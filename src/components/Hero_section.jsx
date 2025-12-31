import React from 'react'
import ShoeImg from "../assets/heropic.png";
import flip from "../assets/flip.png";
import Amazon from "../assets/amazon.png";
import "./Hero_section.css"

const Hero_section = () => {
  return (
    
    <section>
    <div className="left_hero">
      <h1>YOUR FEET DESERVE THE BEST</h1>
      <p>
        YOUR FEET DESERVE THE BEST AND WE’RE HERE TO HELP YOU WITH OUR
        SHOES.YOUR FEET DESERVE THE BEST AND WE’RE HERE TO HELP YOU WITH OUR
        SHOES.
      </p>
      <div className="hero_btn">
        <button>Shop Now</button>
        <button className="secondary_btn">Category</button>
      </div>
      <div>
        <div>
          <p>Also Available On</p>
        </div>
        <div className="company_logo">
          <img src={flip} alt="flip"
          className="img_setting" />
          <img src={Amazon} alt="amazon"
          className="img_setting"
          />
        </div>
      </div>
    </div>
    <div className="right_hero">
      <img src={ShoeImg} alt="" 
      className="ShoeImg_setting"
      />
    </div>
  </section>
  )
}

export default Hero_section