function Skills({Full_Details}) {
  return(
  <>
  {/* Services Start */}
  <div className="container-fluid pt-5" id="service">
    <div className="container">
      <div className="position-relative d-flex align-items-center justify-content-center">
        <h1
          className="display-1 text-uppercase text-white"
          style={{ WebkitTextStroke: "1px #dee2e6" }}
        >
          My Skills
        </h1>
        <h1 className="position-absolute text-uppercase text-primary">
          Technical And Soft Skills
        </h1>
      </div>
      <div className="row pb-3">
        {Full_Details.skills.map((skill)=>
        <div className="col-lg-4 col-md-6 text-center justify-content-left align-items-left mb-5">
          <div className="d-flex align-items-center justify-content-left mb-4">
            <i  className="fa py-2 fa-2x fa-laptop service-icon bg-primary text-white" />
            <h4 className="font-weight-bold ml-1">  {skill}</h4>
        
        </div>
      </div>
        )}
        </div>
      </div>
      </div>
  {/* Services End */}
  
  </>

  )
}
export default Skills;