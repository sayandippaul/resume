function About({Full_Details}) {
  return (
    <>
    
{/* About Start */}
  <div className="container-fluid py-5" id="about">
    <div className="container">
      <div className="position-relative d-flex align-items-center justify-content-center">
        <h1
          className="display-1 text-uppercase text-white"
          style={{ WebkitTextStroke: "1px #dee2e6" }}
        >
          About
        </h1>
        <h1 className="position-absolute text-uppercase text-primary">
          About Me
        </h1>
      </div>
      <div className="row align-items-center">
        <div className="col-lg-5 pb-4 pb-lg-0">
          <img
            className="img-fluid rounded w-100"
            src="img/my profile back image .png"
            alt=""
          />
        </div>
        <div className="col-lg-7">
          <h3 className="mb-4">{Full_Details.about_oneliner}</h3>
          {/* <p>Tempor eos dolore amet tempor dolor tempor. Dolore ea magna sit amet dolor eirmod. Eos ipsum est tempor dolor. Clita lorem kasd sed ea lorem diam ea lorem eirmod duo sit ipsum. Amet dolor stet lorem diam dolor justo et dolor dolor dolor</p> */}
          <p>
            {Full_Details.description}
             </p>
          <div className="row mb-3">
            <div className="col-sm-6 py-2">
              <h6>
                Name: <span className="text-secondary">{Full_Details.name}</span>
              </h6>
            </div>
            <div className="col-sm-6 py-2">
              <h6>
                Birthday: <span className="text-secondary">{Full_Details.bday}</span>
              </h6>
            </div>
            <div className="col-sm-6 py-2">
              <h6>
                Degree: <span className="text-secondary">{Full_Details.degree}</span>
              </h6>
            </div>
            <div className="col-sm-6 py-2">
              <h6>
                Designation: <span className="text-secondary">{Full_Details.designation}</span>
              </h6>
            </div>
            <div className="col-sm-6 py-2">
              <h6>
                Phone: <span className="text-secondary">{Full_Details.phone}</span>
              </h6>
            </div>
            <div className="col-sm-6 py-2">
              <h6>
                Email:{" "}
                <span className="text-secondary">{Full_Details.email}</span>
              </h6>
            </div>
            <div className="col-sm-6 py-2">
              <h6>
                Address:{" "}
                <span className="text-secondary">{Full_Details.address}</span>
              </h6>
            </div>
            <div className="col-sm-6 py-2">
              <h6>
                Freelance: <span className="text-secondary">{Full_Details.freelance}</span>
              </h6>
            </div>
          </div>
          <a href="#contact" className="btn btn-outline-primary mr-4">
            Contact Me
          </a>
          {/* <a href="" class="btn btn-outline-primary">Learn More</a> */}
        </div>
      </div>
    </div>
  </div>
  {/* About End */}
  </>
  );
}
export default About;