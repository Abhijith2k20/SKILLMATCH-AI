import React, { useContext } from "react";
import { datacontext } from "./dataprovider";
import Navbar from "../components/Navbar";
import "../styles/dashboard.css";
import progressicon from "../assets/progress.png";
import matchedicon from "../assets/matched.png";
import unmatchedicon from "../assets/unmatched.png";
import sourceicon from "../assets/source.png";

const Dashboard = () => {
  const { match, unmatch, source } = useContext(datacontext);

  const totalSkills = match.length + unmatch.length;
  const progress =
    totalSkills > 0 ? Math.round((match.length / totalSkills) * 100) : 0;

  return (
    <div className="dashboard-background">
      <div>
        <Navbar />
        {/* dashbord info */}
        <div className=" mt-4 container">
          <h1 className="gradient-heading ">Skills Dashboard</h1>
          <p className="text-muted ">
            Track your skill development journey with AI-powered insights
          </p>
        </div>
        <div className="container my-4 mt-5 ">
          {/*Whole Progress Bar */}
          <div
            className=" mb-5 bg-light border-0 bg-white"
            style={{ borderRadius: "20px" }}
          >
            <div className="p-4">
              {/* Header row */}
              <div className="d-flex justify-content-between align-items-center mb-2">
                <div className="d-flex align-items-center gap-2">
                  <img src={progressicon} alt="" height="70" />

                  <div className="mt-3">
                    <h5 className=" fw-bold ">Skill Match Progress</h5>
                    <p className="text-muted small  ">
                      {`${match.length} out of ${totalSkills} skills matched`}
                    </p>
                  </div>
                </div>

                {/* Right side: % match */}
                <span className="gradient-progressbar">
                  {`${progress}% match`}
                </span>
              </div>

              {/* Progress bar */}
              <div
                className="progress mt-3"
                style={{ height: "20px", borderRadius: "50px" }}
              >
                <div
                  className="progress-bar"
                  role="progressbar"
                  style={{
                    width: `${progress}%`,
                    background:
                      "linear-gradient(90deg, #3b82f6, #2563eb, #9333ea)",
                    borderRadius: "50px",
                  }}
                  aria-valuenow={progress}
                  aria-valuemin="0"
                  aria-valuemax="100"
                />
              </div>
            </div>
          </div>

          <div className="row ">
            {/* Matched Skills */}
            <div className="col-12 col-md-6 order-1">
              <div
                className="card mb-4 ms-2 me-3 border-0 bg-white"
                style={{ borderRadius: "10px" }}
              >
                <div className="mb-3 mt-3">
                  {/* Title */}
                  <div className="d-flex align-items-center gap-2">
                    <img src={matchedicon} alt="" height="70" />
                    <div className="mt-3">
                      <h5 className="fw-bold">Matched Skills</h5>
                      <p
                        style={{
                          backgroundColor: "rgb(226, 251, 232)",
                          color: "rgb(76, 126, 82)",
                        }}
                        className="badge  text-muted small"
                      >{`${match.length} Skills`}</p>
                    </div>
                  </div>
                  <p className="ms-3 text-muted small">
                    Skills that align with job requirements:
                  </p>

                  {/* Skills Badges */}
                  <div className="d-flex flex-wrap gap-2 ms-3 me-3 mb-3">
                    {match.map((skill, index) => (
                      <span
                        key={index}
                        className=" custombadges-match small  border"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Unmatched Skills  */}
            <div className="col-12 col-md-6 order-2">
              <div
                className="card mb-4 ms-2 me-3 border-0 bg-white"
                style={{ borderRadius: "10px" }}
              >
                <div className="mb-3 mt-3">
                  {/* Title */}
                  <div className="d-flex align-items-center gap-2">
                    <img src={unmatchedicon} alt="" height="70" />
                    <div className="mt-3">
                      <h5 className="fw-bold">Skills to Develop</h5>
                      <p className="badge custombadges-unmatch text-muted small">{`${unmatch.length} Skills`}</p>
                    </div>
                  </div>
                  <p className="ms-3 text-muted small">
                    Skills to improve for better job matches
                  </p>

                  {/* Skills Badges */}
                  <div className="d-flex flex-wrap gap-2 ms-3 me-3 mb-3">
                    {unmatch.map((skill, index) => (
                      <span
                        key={index}
                        className=" small custombadges-unmatch  border"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* source start from here */}
        <div
          className=" container  bg-white border-0 "
          style={{ borderRadius: "16px" }}
        >
          {/* Header */}
          <div className="p-2 d-flex align-items-center gap-2 ">
            <img src={sourceicon} alt="" height="70" />
            <div>
              <h5 className="mb-1 ms-2 mt-2 fw-bold">
                AI-Recommended Learning
              </h5>
              <p className="mb-0 ms-2 small text-muted">
                Personalized courses to boost your skills
              </p>
            </div>
          </div>

          {/* Skills list */}
          <div>
            {Object.entries(source).map(([skill, links]) => (
              <div key={skill} className="card border-0  bg-light mb-2">
                <div className="card-body  d-flex justify-content-between align-items-center">
                  
                  {/* Skill name on left */}
                  <span className="fw-semibold">{skill}</span>

                  {/* Learn link on right */}
                  <a
                    href={links[0]}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="gradient-button small text-decoration-none"
                  >
                    Start Learning
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* Footer */}
          <div className="p-3 border-top">
            <p className="text-muted small text-center mb-0">
              All resources are carefully vetted and completely free
            </p>
          </div>
        </div>
        {/* source end here */}
      </div>
    </div>
  );
};

export default Dashboard;