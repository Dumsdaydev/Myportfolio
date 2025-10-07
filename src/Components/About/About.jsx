import React from 'react'
import './About.css'
import theme_pattern from '../../assets/theme_pattern.svg'
import profile_img from '../../assets/profile-img2.jpg'

const About = () => {
  return (
    <div id='about' className='about'>
      <div className="about-title">
        <h1>About me</h1>
        <img src={theme_pattern} alt="" />
      </div>
      <div className="about-sections">
        <div className="about-left">
            <img src={profile_img} alt="" />
        </div>
        <div className="about-right">
            <div className="about-para">
                <p>I'm a software developer, open source advocate with over 5 years of experience in front-end development. i specialize in Front-End development but can easily adapt to new frameworks, and i provide services in web app development, mobile app development. Open to fulltime, part-time, or remote roles.</p>
            </div>
            <div className="about-skills">
                <div className="about-skill"><p>HTML & CSS</p><hr style={{width:'50%'}}/></div>
                <div className="about-skill"><p>React JS</p><hr style={{width:'70%'}}/></div>
                <div className="about-skill"><p>JavaScript</p><hr style={{width:'60%'}}/></div>
                <div className="about-skill"><p>Next JS</p><hr style={{width:'50%'}}/></div>
            </div>
        </div>
      </div>
      <div className="about-achievements">
        <div className="about-achievement">
            <h1>5+</h1>
            <p>YEARS OF EXPERIENCE</p>
        </div>
        <hr />
        <div className="about-achievement">
            <h1>5+</h1>
            <p>PROJECT COMPLETED</p>
        </div>
        <hr />
        <div className="about-achievement">
            <h1>10+</h1>
            <p>HAPPY CLIENTS</p>
        </div>
      </div>
    </div>
  )
}

export default About
