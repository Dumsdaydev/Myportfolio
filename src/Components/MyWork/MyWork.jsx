import React from "react";
import "./MyWork.css";
import mywork_data from "../../assets/mywork_data";
import arrow_icon from "../../assets/arrow_icon.svg";

const MyWork = () => {
  return (
    <div id="work" className="mywork">
      <div className="mywork-title">
        <h1>Coming <span>soon</span></h1>
      </div>

      <div className="mywork-container">
        {mywork_data.map((work, index) => (
          <div key={index} className="mywork-card">
            <img src={work.w_img} alt={work.w_name || "Project"} />
            <div className="mywork-overlay">
              <h3>{work.w_name || "Project Title"}</h3>
            </div>
          </div>
        ))}
      </div>

      <div className="mywork-showmore">
        <p>Show More</p>
        <img src={arrow_icon} alt="Arrow icon" />
      </div>
    </div>
  );
};

export default MyWork;
