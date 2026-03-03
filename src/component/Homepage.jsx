import About from "./About"
import Contact from "./Contact"
import Footer from "./Footer"
import Navbar from "./Navbar"
import Projects from "./Projects"
import Section from "./Section"
import Skills from "./Skills"

const Homepage =()=>{
    const card=[
        {
          name:'Madhusmita Sahoo',
          domain_name:'I am a Python Full-Stack Developer',
          about:'Proficient in Python-driven back-end development and modern front-end frameworks, capable of designing, developing, and deploying complete web solutions.',
          btn:'download cv',
          img_url:''  
        }
        
    ]
    return(
        <div>
            <Navbar/>

            <div className="section">
                {
                    card.map((card)=>{
                        return(
                            <Section data={card}/>
                        )
                    })
                }
                
            </div>
             <div className="content">
                <About/>

            </div> 
            <Skills/>
            <Projects/>
            <Contact/>
            <Footer/>

        </div>
    )
}
export default Homepage