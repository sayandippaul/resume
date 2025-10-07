function Tech_stacks({Full_Details}) {
  // there are different type of proficiency catagorise each and make loop like keep all same type together
  const proficiencyCategories = {};

  Full_Details.Tech_stacks.forEach((tech) => {
    if (!proficiencyCategories[tech.proficiency]) {
      proficiencyCategories[tech.proficiency] = [];
    }
    proficiencyCategories[tech.proficiency].push(tech);
  });
  console.log(proficiencyCategories);

  return (
    <>
      {/* Skill Start */}
      <div className="container-fluid py-5" id="skill">
    <div className="container">
      <div className="position-relative d-flex align-items-center justify-content-center">
        <h1
          className="display-1 text-uppercase text-white"
          style={{ WebkitTextStroke: "1px #dee2e6" }}
        >
          Technologies
        </h1>
        <h1 className="position-absolute text-uppercase text-primary">
          Tech Stacks
        </h1>
      </div>

      <div className="row align-items-center">
        <div className="d-flex flex-wrap justify-content-center mb-4">
          {Object.entries(proficiencyCategories).map(([proficiency, techs]) => (
            <div className="col-md-4" key={proficiency}>
              <div className="skill mb-4">
                <h6 className="font-weight-bold text-primary mr-2">{proficiency}</h6>
                {techs.map((tech, index) => (
                  <h6 className="font-weight-bold ml-2 mr-2" key={index}>{tech.name}</h6>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

           
  {/* Skill End */}
 </div>
 </div>
        </> 
    )
  }
  export default Tech_stacks;