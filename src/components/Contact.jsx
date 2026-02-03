import React from 'react'
import { FaInstagram } from "react-icons/fa";
import { CiFacebook } from "react-icons/ci";
import { CiLinkedin } from "react-icons/ci";
import { FaSquareXTwitter } from "react-icons/fa6";
import { FaGithubSquare } from "react-icons/fa";
import { SiGmail } from "react-icons/si";

const Contact = () => {
  return (
    <>
    <div className="container contact" id='contact'>
        <h1>CONTACT ME</h1>
        <div className="contact-icon"
         data-aos="zoom-in-up"
    data-aos-duration="1000">
            <a href="https://www.google.com" target="_blank" className="items">
                <FaInstagram className="icons"></FaInstagram>
            </a>
            <a href="https://www.google.com" target="_blank" className="items">
                <CiFacebook className="icons"></CiFacebook>
            </a>
            <a href="https://www.google.com" target="_blank" className="items">
                <CiLinkedin className="icons"></CiLinkedin>
            </a>
            <a href="https://www.google.com" target="_blank" className="items">
                <FaSquareXTwitter className="icons"></FaSquareXTwitter>
            </a>
            <a href="https://www.google.com" target="_blank" className="items">
                <FaGithubSquare className="icons"></FaGithubSquare>
            </a>
            <a href="mailto:harshitchaudhary375@gmail.com" target="_blank" className="items">
               <SiGmail className="icons"></SiGmail>
            </a>
        </div>
    </div>
    
    
    </>
  );
};


export default Contact