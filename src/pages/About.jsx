import { useEffect, useRef, useState } from "react"
import { Link } from "react-router-dom"
import { Helmet } from "react-helmet-async"
import Typed from "typed.js"
import TypingEffect from "../shared/components/TypingEffect"
import profile from "../assets/images/profile/slider-commapp_v3_1_2.jpg"

const AboutPage = () => {
  return (
    <>
     
     <Helmet>
      <title>React Webpage Portfolio | About</title>
     </Helmet>

     <section id="about" className="text-light">

      <div className="container-fluid">
       <div className="row">

        <div className="col-md-3 col-lg-3 p-3 border-top border-end border-primary border-2" id="profilInfo">
        <h1 className="text-uppercase text-center fw-bolder text-light animate__animated animate__fadeIn animate__infinite infinite animate__slow">About Me</h1>

        <center><img src={profile} className="w-75 img-fluid" id="portfolio" /></center>
        <div className="mt-3 text-light">
            <h6><i className="fa fa-user" /> Jeff Ronald G. Gamasan</h6>
            <h6><i className="fa fa-phone-alt" /> 09350448736</h6>
            <h6><i className="fa fa-envelope" /> jeffgamasan@gmail.com</h6><hr/>

            <h5 className="text-center text-uppercase">Freelance</h5>
            <h6><i className="fa-solid fa-code"></i> FrontEnd Web developer(HTML, CSS3, JS, BS5) </h6>
            <h6><i className="fa-solid fa-code"></i> ReactJS developer</h6>
            <h6><i className="fa-solid fa-code"></i> PHP+MySQL, Laravel, CodeIgniter developer</h6>
            <h6><i className="fa-solid fa-headset"></i> Enterprise Network Setup</h6><hr/>
            
            <h5 className="text-uppercase text-center">Current Work</h5>
            <h6><i className="fa-solid fa-headset"></i> IT techincal Support - Government Employee</h6>
            <h6><i className="fa-solid fa-person-chalkboard"></i> Part Time - Computer Science Instructor - Private School (Bernardo College) </h6><hr/>
            
            <h5 className="text-center text-uppercase">Past Works</h5>      
            <h6><i className="fa-solid fa-chalkboard-user"></i> IT Instructor - Private School (AZGH College Inc)</h6>      
            <h6><i className="fa-solid fa-headset"></i> IT Technical Support - A. Zarate General Hospital</h6>      
        </div>
        </div>

        <div className="col-md-9 col-lg-9 pt-md-4 pt-lg-4 pt-2">
            
          <h2 className="position-absolute"><TypingEffect /> {/* 👈 Insert here */}</h2>
          
          <p className="about-me pt-5">
            Hi, I'm Jeff Ronald Gamasan from the Philippines, a web developer and network administrator with over 11 years of hands-on experience in web development. From 2015 to 2020, I worked as an IT Instructor, where I had the privilege of teaching various areas in Information Technology — particularly focusing on frontend web development. Since then, I have spent 6 years as an IT Technical Support and Network Administrator, handling technical support, systems, and network maintenance, and I have built solid experience in enterprise network setup. I have also completed Cisco training and currently I'm preparing for the CCNA certification exam. Today, I continue to share my knowledge and skills as a part-time Computer Science Professor and Instructor at a private school in Las Piñas.</p>

          <p className="about-me">
            Beyond the classroom and the server room, I am also a TESDA-certified professional. I hold the Trainers Methodology Level I (TM-1) and the National Certificate II (NC II) in Computer Systems Servicing, and I am a certified National TVET Trainer (NTTC) and TESDA Trainer for Computer Systems Servicing NC II. I am now awaiting my loading as a TESDA Assessor, so I can help certify the next generation of IT technicians.</p>

           <p className="about-me">Although I have years of experience, I humbly consider myself a lifelong learner. As a web developer and network professional, I treat myself as a newbie every day — always open to learning new things and improving my craft. I believe that staying grounded and constantly curious is key to growing in this ever-evolving field.

            I’m now looking to take on freelance opportunities, especially in frontend web development and network setup, to further enhance my skills and work on real-world projects. My current skill set includes:</p>

            <code className="about-me-list text-light fw-bolder">
              <ul>
              <li>HTML</li>
              <li>CSS3</li>
              <li>Bootstrap</li>
              <li>JavasCript, JQuery</li>
              <li>React JS</li>
              <li>PHP+MySQL</li>
              <li>
                PHP Frameworks
                <ul>
                   <li>Laravel</li>
                   <li>CodeIginiter</li>
                </ul>
              </li>
              <li>Computer Troubleshoot (Hardware/Software)</li>
              <li>Systems Servers Maintanance</li>
              <li>Fortinet Firewall Configurations and Maitanance</li>
              <li>
               Networking
                <ul>
                 <li>CCNA Training</li>
                 <li>Cisco Router Configuration</li>
                 <li>Cisco Switch Configuration</li>
                 <li>VLAN and Trunking</li>
                 <li>Inter-VLAN Routing</li>
                 <li>DHCP Configuration</li>
                 <li>Static Routing and OSPF</li>
                 <li>NAT/PAT and ACL</li>
                 <li>UniFi Network Administration</li>
                 <li>Network Troubleshooting</li>
                </ul>
              </li>
              <li>Windows Administration</li>
              <li>IT Infrastructure Support</li>
              <li>System Deployment and Maintenance</li>
            </ul>

            </code>
            <p className="about-me">If you’re looking for someone to help you build or improve your website, or to design and set up a reliable network for your office or business, I’d be happy to collaborate. I believe in earning trust through quality work — so you can test my skills first, and if you're not satisfied, you are not obliged to pay.

            Feel free to reach out to me via email: jeffgamasan@gmail.com

            Looking forward to working with you!
          </p>

        </div>

       </div>
      </div>

    </section>
     
    </>
  )
}

export default AboutPage
