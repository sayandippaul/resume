function StudiesAndHobbies({Full_Details}) {
  return(
    <>
    {/* Studies and Hobbies Start */}
  <div className="container-fluid py-5" id="testimonial">
    <div className="container">
      <div className="position-relative d-flex align-items-center justify-content-center">
        <h1
          className="display-1 text-uppercase text-white"
          style={{ WebkitTextStroke: "1px #dee2e6" }}
        >
          LIFE
        </h1>
        <h1 className="position-absolute text-uppercase text-primary">
          Study And Personal Hobbies{" "}
        </h1>
      </div>
      <div className="row justify-content-center">
        <div className="col-lg-8">
          <div className="owl-carousel testimonial-carousel">
            {Full_Details.hobbies.map((hobby, index) => (
              <div className="text-center" key={index}>
                <i className="fa fa-3x fa-quote-left text-primary mb-4" />
                <h4 className="font-weight-light mb-4">
                  {hobby}
                </h4>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  </div>
  {/* Studies and Hobbies End */}

</>
  )
}
export default StudiesAndHobbies;