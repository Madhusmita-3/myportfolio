import { FaArrowDownLong } from "react-icons/fa6"

const Navbar=()=>{
    const arr=['home','about','skill','project','contact']
    return(
        <div>
            <nav>
                <div className="logo">
                    MADHUSMITA.
                </div>
                <ul className="navlist">
                    {/* {
                        arr.map((ele)=>{
                            return( */}
                                <li className="active">
                                    <a href="#home">home</a>
                                    </li>
                                    <li className="active">
                                    <a href="#about">about</a>
                                    </li>
                                    <li className="active">
                                    <a href="#skills">skill</a>
                                    </li>
                                    <li className="active">
                                    <a href="#projects">project</a>
                                    </li>
                                    <li className="active">
                                    <a href="#contact">contact</a>
                                </li>
                            {/* )
                        })
                    } */}

                </ul>
               <a href="/Madhusmita_Sahoo_CV.pdf" download>
                <button className="btn_nav">
                  <FaArrowDownLong /> Download CV
                </button>
              </a>

            </nav>



        </div>
    )
}
export default Navbar