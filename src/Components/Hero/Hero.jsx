import React from 'react'
import './Hero.css'
import profile_img from '../../assets/profile-img.jpg'
import AnchorLink from 'react-anchor-link-smooth-scroll'

const Hero = () => {
  return (
    <div id='home' className='hero'>
      <img src={profile_img} alt="" />
      <h1><span>I'm Dunsin Agboola,</span> Frontend developer based in Nigeria.</h1>
      <p>I am a frontend developer from Ado-Ekiti, Nigeria with 5years of experience.</p>
      <div className="hero-action">
        <div className="hero-connect"><AnchorLink className='anchor-link' offset={50} href='#contact'>Connect With Me</AnchorLink></div>
       <a
         href="/Dunsin-Agboola-CV(4).pdf"
         target="_blank"
         rel="noopener noreferrer"
         className="hero-resume"
       >
          My Resume
       </a>

      </div>
    </div>
  )
}

export default Hero
