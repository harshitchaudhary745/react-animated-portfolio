import React, { useEffect, useRef } from "react";
import hero from "./data/hero.json";
import Typed from "typed.js";

const Home = () => {
  const typedRef = useRef(null);
  useEffect(() => {
    const option = {
      strings: [
        "Welcome to my profile",
        "My Name is Harshit Chaudhary",
        "I'm a Developer",
        "I'am a Coder",
      ],
      typeSpeed: 50,
      backSpeed: 50,
      loop: true,
    };
    const typed = new Typed(typedRef.current, option);

    return () => {
      typed.destroy();
    };
  }, []);
  return (
    <>
      <div className="container home" id="home">
        <div className="left" data-aos="fade-up-right"
    data-aos-duration="1000">
          <h1 ref={typedRef}> </h1>

          <a href="" className="btn btn-outline-warning my-2">
            Download Resume
          </a>
        </div>
        <div className ="right" >      
    
          <div className="img" data-aos="fade-up-left"
    data-aos-duration="1000">
            <img src={`/assets/${hero.imgSrc}`} alt="" />
          </div>
        </div>
      </div>
    </>
  );
};

export default Home;
