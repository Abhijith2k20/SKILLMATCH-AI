import React from "react";
import Navbar from "../components/Navbar";

const test = () => {
  const progress = 80;

  const match = ["nodejs", "react", "hml", "css"];
  const unmatch = ["nodejs", "react", "hml", "css"];
  const totalSkills = match.length + unmatch.length;

  return (
    <div>
      <div>
        <Navbar />
        <div className="container my-4 mt-5 ">
          {/*Whole Progress Bar */}
          <div
            className="card mb-5 bg-light shadow"
            style={{ borderRadius: "10px"}}
          >
            <div className="p-4">
              {/* Header row */}
              <div className="d-flex justify-content-between align-items-center mb-2">
                <h5 className="m-0">Skill Match Progress</h5>
                <span className="badge" style={{backgroundColor: "rgb(78, 70, 220)"}}>{`${progress}% match`}</span>
              </div>

              {/* Subtext */}
              <p className="text-muted small m-0">
                {`${match.length} out of ${totalSkills} skills matched`}
              </p>

              {/* Progress bar */}
              <div
                className="progress mt-3"
                style={{ height: "10px", borderRadius: "50px" }}
              >
                <div
                  className="progress-bar"
                  role="progressbar"
                  style={{
                    width: `${progress}%`,
                    backgroundColor: "black",
                    borderRadius: "50px",
                  }}
                  aria-valuenow={progress}
                  aria-valuemin="0"
                  aria-valuemax="100"
                />
              </div>
            </div>
          </div>

          <div className=" row">
            {/* Matched Skills */}
            <div
              className="col card mb-5 ms-2 me-3 shadow"
              style={{ borderRadius: "10px" }}
            >
              <div className="mb-3 mt-4">
                {/* Title */}
                <h5 className="ms-3">Matched Skills</h5>
                <p className="ms-3 text-muted small">
                  Skills that align with job requirements:
                </p>

                {/* Skills Badges */}
                <div className="d-flex flex-wrap gap-2 ms-3 me-3 mb-3">
                  {match.map((skill, index) => (
                    <span
                      key={index}
                      className="badge  border"
                      style={{backgroundColor: "rgb(226, 251, 232)",color: "rgb(76, 126, 82)"}}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Unmatched Skills  */}
            <div
              className="col card mb-5 ms-3 me-2 shadow"
              style={{ borderRadius: "10px" }}
            >
              <div className="mb-3 mt-4">
                {/* Title */}
                <h5 className="ms-3">Unmatched Skills</h5>
                <p className="ms-3 text-muted small">
                  Skills to develop for better job matches:
                </p>

                {/* Skills Badges */}
                <div className="d-flex flex-wrap gap-2 ms-3 me-3 mb-3">
                  {unmatch.map((skill, index) => (
                    <span
                      key={index}
                      className="badge bg-light text-dark border"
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
    </div>
  );
};

export default test;
