function Projects({Full_Details}) {
  return (
    <>
    
  {/* Projects Start */}
  <div className="container-fluid pt-5 pb-3" id="portfolio">
    <div className="container">
      <div className="position-relative d-flex align-items-center justify-content-center">
        <h1
          className="display-1 text-uppercase text-white"
          style={{ WebkitTextStroke: "1px #dee2e6" }}
        >
          Projects
        </h1>
        <h1 className="position-absolute text-uppercase text-primary">
          My Projects
        </h1>
      </div>
      <div className="row portfolio-container">
      {Full_Details.projects.map((project, index) => (
        <div className="col-lg-4 col-md-6 mb-4 portfolio-item 1 2 4" key={index}>
            <div className="position-relative overflow-hidden mb-2">
            <img
              className="img-fluid rounded w-100"
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRgWbOpz2c8di_WiTusRhniMWcAiNAEkuVFZg&s"
              alt=""
            />
            <h2 className="font-weight-medium mb-4 text-primary">{project.title}</h2>
              {/*how to set a read more after some text */}

              <p className="font-weight-bold mb-4">
                {project.description}
              </p>


            <a className="btn btn-sm btn-outline-primary py-2" href={project.demoLink}>
              Demo Link
            </a>
          <a className="btn btn-sm btn-outline-primary py-2 ml-3" href={project.githubLink}>
            <i class="fab fa-github mr-2">  </i>

                Github
            </a>
          </div>
        </div>
        ))}
      </div>
    </div>
  </div>
  {/* Projects End */}
    </>
  );
}
export default Projects;