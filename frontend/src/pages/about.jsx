import React from "react";
import ReactDom from "react-dom";
import imgss from "../assets/womenworking.jpeg";
import imgsss from "../assets/aboutimg.jpg";

class About extends React.Component {

    render() {
        return <>
            <div className="maincontai-ner" >
                <div className="abt-page">

                    <div className="one">
                        <span><h2 style={{ textAlign: "center", }}><u style={{ fontSize: "50px", fontStyle: "italic", marginTop: "10%" }}>In Our Job Portal</u></h2></span>
                        <p >our mission is to connect talented professionals with the companies that are shaping the
                            future. We believe that finding a meaningful career shouldn't be a struggle, and that great companies deserve to find great people. We're more than just a job board. We've built
                            a platform that uses smart matching technology and  a curated selection of opportunities
                            to cut through the noise. For job seekers, this means less  time searching and more time
                            applying for jobs that truly fit their skills and ambitions. For  employers, it means fi-
                            nding high-quality, pre-qualified candidates faster, allowing them to focus on building
                            their teams, not on sorting through irrelevant applications .</p>
                    </div>
                    <div className="second">
                        <img src={imgss} alt=" no image found" style={{
                            height: "75vh", width: "100%", transition: "height 0.3s ease",borderRadius: "5%",
                            margin: "7%", display: "flex", justifyContent: "center", alignItems: "center"
                        }} />
                    </div>

                </div>
                <div className="abt-pag2">

                    <div className="third" style={{ height: 'auto' }} >
                        <img src={imgsss} alt=" no image found" style={{
                            height: "68vh", width: "80%", transition: "height 0.3s ease",
                            borderRadius: "5%", marginLeft: '9%', marginTop: "5%"
                        }} />
                    </div>
                    <div className="four">
                        <span><h2 style={{ textAlign: "center", fontSize: "8vh",marginTop:'3%' }}><u>Our Leadership</u></h2></span>
                        <p>This option expands on the idea of serving "society" and "employees" by highlighting the team'srole
                            in building a strong company culture and a positive community impact."Our leadership team is diverse,
                            dedicated, and committed to empowering our employees to fulfill our mission. By fostering strong
                            partnerships and collaboration, they serve and support job seekers, employers, society, and our employees.
                            Beyond their professional roles, our leaders are deeply invested in nurturing a culture of respect, collaboration,
                            and continuous growth within our company. They lead by example, encouraging every employee to take ownership and
                            contribute to our shared goals. This commitment extends to our wider community, as our leadership actively champions
                            initiatives that promote diversity, equity,and inclusion, ensuring our platform not only connects talent but also contributes
                            to a more just and accessible job market for all."</p>
                    </div>
                </div>
                <div className="contacts">
    <h2>📞 Contact Us</h2>

    <div className="contact-details">
        <p><strong>📧 Email:-</strong><br />
            &nbsp;&nbsp;&nbsp; nileshpatil7767@gmail.com<br />
            &nbsp;&nbsp;&nbsp; anisbobade1590@gmail.com
        </p>

        <p><strong>📱 Phone No:-</strong><br />
            &nbsp;&nbsp;&nbsp; +91 7767031987<br />
            &nbsp;&nbsp;&nbsp; +91 8530840776
        </p>

        <p><strong>📍 Address:-</strong><br />
            3rd Floor, Ashirwad Complex,<br />
            Giri's Tech Hub, 199/A,<br />
            Old Mumbai - Pune Hwy,<br />
            Chinchwad, Pune, Maharashtra 411019
        </p>
    </div>
</div>

                <div className="copy-rgt">

                    <footer>@Copy Right 2025</footer>
                </div>
            </div>

        </>
    }
}
export default About;