import { FaInstagramSquare } from "react-icons/fa";
import PROFILE from  "../../src/assets/profile1.png"
import { FaArrowDownLong, FaLinkedin } from "react-icons/fa6";
import { FaGithubSquare } from "react-icons/fa";
const Section=({data})=>{
    const {name}=data
    const{domain_name}=data
    const{about}=data
    const{ btn}=data
    return(
        <div>
            <div className="hero">
                <div className="hero-left"> 
                   
                        <h1>{name}</h1>
                        <h2>{domain_name}</h2>
                        <p>{about}</p>
                    
                
                
                     <div className="buttons">
                        <button className="btn"><FaArrowDownLong />{btn}</button>
                        <div className="social_icon">
                            <a href=""><FaInstagramSquare size={50}  /></a>
                            <a href=""><FaGithubSquare size={50} /></a>
                            <a href=""><FaLinkedin  size={50}/></a>
                        </div>
                     </div>
                </div>

                

               <div className="hero-right">
                  <div className="circle-rotate">
                    <div className="circle-border"></div>
                
                    <div className="circle-image">
                      <img src={PROFILE} alt="profile" />
                    </div>
                  </div>
                </div>


             </div>   

        </div>
    )
}
export default Section