function Navbar(){
    return(
            <>
            {/* Navbar Start */}
  <nav className="navbar fixed-top shadow-sm navbar-expand-lg bg-light navbar-light">
    <a href="index.html" className="navbar-brand ml-lg-3">
      <h1 className="m-0 display-5">
        <span className="text-primary">Res</span>ume
      </h1>
    </a>
    <button
      type="button"
      className="navbar-toggler"
      data-toggle="collapse"
      data-target="#navbarCollapse"
    >
      <span className="navbar-toggler-icon" />
    </button>
    <div className="collapse navbar-collapse px-lg-3" id="navbarCollapse">
      <div className="navbar-nav m-auto py-0">
        <a href="#home" className="nav-item nav-link active">
          Home
        </a>
        <a href="#about" className="nav-item nav-link">
          About
        </a>
        <a href="#qualification" className="nav-item nav-link">
          Education
        </a>
        <a href="#skill" className="nav-item nav-link">
          Technologies
        </a>
        <a href="#service" className="nav-item nav-link">
          Skills
        </a>
        <a href="#portfolio" className="nav-item nav-link">
          Projects
        </a>
        <a href="#testimonial" className="nav-item nav-link">
          Hobbies
        </a>
        {/* <a href="" class="nav-item nav-link"></a> */}
      </div>
      <a href="#contact" className="btn btn-outline-primary d-none d-lg-block">
        Contact Now
      </a>
    </div>
  </nav>
  {/* Navbar End */}

   {/* Video Modal Start */}
  <div
    className="modal fade"
    id="videoModal"
    tabIndex={-1}
    role="dialog"
    aria-labelledby="exampleModalLabel"
    aria-hidden="true"
  >
    <div className="modal-dialog" role="document">
      <div className="modal-content">
        <div className="modal-body">
          <button
            type="button"
            className="close"
            data-dismiss="modal"
            aria-label="Close"
          >
            <span aria-hidden="true">×</span>
          </button>
          {/* 16:9 aspect ratio */}
          <div className="embed-responsive embed-responsive-16by9">
            <iframe
              className="embed-responsive-item"
              src=""
              id="video"
              allowscriptaccess="always"
              allow="autoplay"
            />
          </div>
        </div>
      </div>
    </div>
  </div>
  {/* Video Modal End */}
  </>
    )
}
export default Navbar;