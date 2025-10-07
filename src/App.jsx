import Navbar from './Components/Navbar';
import Front_image from './Components/Front_image';
import About from './Components/About';
import Education_and_experience from './Components/Education_and_experience';
import Skills from './Components/Skills';
import Tech_stacks from './Components/Tech_Stacks';
import Projects from './Components/Projects';
// import Blog from './Components/Blog';
import StudiesAndHobbies from './Components/StudiesAndHobbies';
import Contact from './Components/Contact';
import Footer from './Components/Footer';
import Full_Details_backup from "./UserData.json";
import React from 'react';
import { useEffect ,useState} from 'react';
import { fetchPortfolioJSON } from "./Components/GetDataFromSheet";
import Loader from './Components/Loader';

function App() {
    const [Full_Details, setFull_Details] = useState(null);
  useEffect(() => {
  async function getData() {
    try {
      const json = await fetchPortfolioJSON();
      setFull_Details(json || Full_Details_backup);
    } catch (err) {
      console.error(err);
      setFull_Details(Full_Details_backup);
    }
  }
  getData();
}, []);
 
if (!Full_Details) {
  return <Loader/>; // a spinner
}

  
  return (
    <>
      <Navbar />
      <Front_image Full_Details={Full_Details} />
      <About Full_Details={Full_Details} />
      <Education_and_experience Full_Details={Full_Details} />
      <Tech_stacks Full_Details={Full_Details} />
      <Skills Full_Details={Full_Details} />
      <Projects Full_Details={Full_Details} />
      <StudiesAndHobbies Full_Details={Full_Details} />
      <Contact Full_Details={Full_Details} />
      <Footer Full_Details={Full_Details} />
      {/*<Blog /> that are in extra..txt*/}
    </>
  )
}
export default App
