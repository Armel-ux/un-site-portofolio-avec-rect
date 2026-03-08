import { Mail } from "lucide-react"
import img from '../assets/img.jpg'

export function Home(){

    return(
        <div className="flex flex-col-reverse md:flex-row justify-center items-center md:my-16 my-10">
            
            <div className="mt-10 md:mt-0">
                <h1 className="text-4xl md:text-6xl font-bold text-center md:text-left my-3 md:mt-0">Bonjour, 
                    <br /> Je suis <span className="text-accent "
                        >ArmelDev </span>
                </h1>
                <p className="my-2 text-xl text-center md:text-left">
                    je suis étudiant en prémière année d'informatique <br />                   
                    je fais du développement frond-end et back-end <br/>
                    n'hesitez pas à me contacter si vous avez bésoin de moi
                </p>

                <a href="#" className="btn btn-accent w-full sm:w-fit"><Mail className="w-5 h-5"/>Contacter-moi </a>
            </div>

            <div className="md:ml-50 mb-8 ">
                <img src={img} 
                className="rounded-2xl w-96 h-96  object-cover border-8 border-accent "
                style={{borderRadius:"50% 50% 62% 38% / 28% 32% 68% 72%"}} />
            </div>
        </div>
    )
}