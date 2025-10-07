function Education_and_experience({Full_Details}) {

  // run loop for education
  return (
    
    <>
    
     {/* Qualification Start */}
  <div className="container-fluid py-5" id="qualification">
    <div className="container">
      <div className="position-relative d-flex align-items-center justify-content-center">
        <h1
          className="display-1 text-uppercase text-white"
          style={{ WebkitTextStroke: "1px #dee2e6" }}
        >
          Quality
        </h1>
        <h1 className="position-absolute text-uppercase text-primary">
          Education &amp; Experience
        </h1>
      </div>
      <div className="row align-items-center">
        <div className="col-lg-6">
          <h3 className="mb-4">My Education</h3>
          <div className="border-left border-primary pt-2 pl-4 ml-2">
            {Full_Details.education.map((edu, index) => (
              <div className="position-relative mb-4" key={index}>
                <i
                  className="far fa-dot-circle text-primary position-absolute"
                  style={{ top: 2, left: "-32px" }}
                />
                <h5 className="font-weight-bold mb-1">{edu.degree}</h5>
                <p className="mb-2">
                  <strong>{edu.institute}</strong> |{" "}
                  <small>{edu.year}</small>
                </p>
                <p>{edu.details}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="col-lg-6">
          <h3 className="mb-4">My Experience</h3>
          <div className="border-left border-primary pt-2 pl-4 ml-2">
            {Full_Details.experience.map((exp, index) => (
              <div className="position-relative mb-4" key={index}>
                <i
                  className="far fa-dot-circle text-primary position-absolute"
                  style={{ top: 2, left: "-32px" }}
                />
                <h5 className="font-weight-bold mb-1">{exp.position}</h5>
                <p className="mb-2">
                  <strong>{exp.company}</strong> |{" "}
                  <small>{exp.duration}</small>
                </p>
                <p>{exp.details}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  </div>
  {/* Qualification End */}
</>
)
} export default Education_and_experience;
