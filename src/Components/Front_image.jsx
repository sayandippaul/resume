// get props from App.jsx
import React, { useState } from "react";
import { useEffect } from "react";

function Front_image({ Full_Details }){
  function getDirectDownloadLink(shareableLink) {
  try {
    const fileIdMatch = shareableLink.match(/\/d\/(.*?)\//);
    if (!fileIdMatch) {
      console.error("Invalid Google Drive link format!");
      return null;
    }
    const fileId = fileIdMatch[1];
    return `https://drive.google.com/uc?export=download&id=${fileId}`;
  } catch (error) {
    console.error("Error converting link:", error);
    return null;
  }
}
const [directLink, setDirectLink] = useState("");
useEffect(() => {
  setDirectLink(getDirectDownloadLink(Full_Details.cvlink));
  
  // console.log("Direct Download Link:", directLink);
}, [Full_Details.cvlink]);

    return(
      <>
      
  {/* Header Start */}
  <div
    className="container-fluid bg-primary d-flex align-items-center mb-5 py-5"
    id="home"
    style={{ minHeight: "100vh"}}
  >
    <div className="container">
      <div className="row align-items-center">
        <div className="col-lg-5 pb-5 pb-lg-0 " style={{justifyContent:"center", display:"flex"}}>
          <img
            style={{ maxHeight: "300px", maxWidth: "300px" }}
            className="img-fluid w-100 rounded-circle shadow-sm"
            src={Full_Details.frontimagepath}
            alt=""
          />
        </div>
        <div className="col-lg-7 text-center text-lg-left">
          <h3 className="text-white font-weight-normal mb-3">I'm</h3>
          <h1
            className="display-3 text-uppercase text-primary mb-2"
            style={{ WebkitTextStroke: "2px #ffffff" }}
          >
            {Full_Details.name}
          </h1>
          <h1 className="typed-text-output d-inline font-weight-lighter text-white" />
          <div className="text-white mb-4 font-weight-Bolder">
            {Full_Details.oneline}
          </div>
          <div className="align-items-center justify-content-center justify-content-lg-start pt-5">
            <a
              href={directLink}
              download="Sayandip_Resume_Latest.pdf"
              className="btn btn-outline-light mr-5"
            >
              Download My Resume
            </a>
            {/* <button type="button" class="btn-play" data-toggle="modal"
                      data-src="https://www.youtube.com/embed/DWRcNpR6Kdc" data-target="#videoModal">
                      <span></span>
                  </button> */}
            {/* <h5 class="font-weight-normal text-white m-0 ml-4 d-none d-sm-block">Play Video</h5> */}
          </div>
        </div>
      </div>
    </div>
  </div>
  {/* Header End */}
      </>
    )
}
export default Front_image;