function Footer({Full_Details}) {
  // check if sociallinks are github linkedin facebook instagram discord twitter
  // then make into buttons
  // else just make them as links
  return (<>
  

  {/* Footer Start */}
  <div className="container-fluid bg-primary text-white mt-5 py-5 px-sm-3 px-md-5">
    <div className="container text-center py-5">
      <div className="d-flex flex-wrap justify-content-center mb-4">
        {Full_Details.sociallinks.map((sociallink) =>
          ["github", "linkedin", "facebook", "instagram", "discord", "twitter"].includes(sociallink.name.toLowerCase()) ? (
            <a
              key={sociallink.name}
              className="btn btn-light btn-social mr-2"
              href={sociallink.link}
            >
              <i className={`fab fa-${sociallink.name.toLowerCase()}`} />
            </a>
          ) : (
            <a key={sociallink.name} className="text-white m-1" href={sociallink.link}>
              {sociallink.name}
            </a>
          )
        )}  </div>
     
      <p className="m-0">
        © <a className="text-white font-weight-bold" /> Designed by{" "}
        <a
          className="text-white font-weight-bold"
          href="https://www.linkedin.com/in/sayandip-paul-4b66aa220/"
        >
          Sayandip Paul
        </a>
      </p>
    </div>
  </div>
  {/* Footer End */}

   {/* Scroll to Bottom */}
  <i className="fa fa-2x fa-angle-down text-white scroll-to-bottom" />
  {/* Back to Top */}
  <a href="#" className="btn btn-outline-dark px-0 back-to-top">
    <i className="fa fa-angle-double-up" />
  </a>
  </>)
}
export default Footer;