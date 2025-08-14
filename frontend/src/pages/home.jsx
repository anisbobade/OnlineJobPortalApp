import React from "react";
import '../assets/css/pages.css';
import imgss from "../assets/homepage.jpg";
const Home = () => {
  return (
    <div className="container-homepg">
        <h3 style={{ textAlign:"center" ,margin:"2%"}}>Welcome Job Portal</h3>
     <img src={imgss} alt=" no image found" style={{
            height: "80vh", width: "100%", transition: "height 0.3s ease",
            border: " 2px solid white"
          }} />
  </div>

  );
};

export default Home;
