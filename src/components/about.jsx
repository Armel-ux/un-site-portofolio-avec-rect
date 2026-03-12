import { Title } from "./title";
import img from "../assets/img.jpg"
import {Wallpaper,MonitorCog,Workflow} from "lucide-react";

const aboutsection = [
    {id:1,
    title:"Je fait du Front-end ",
    description:"Je suis un développeur frontend passionné par la création d'expériences utilisateur exceptionnelles.",
    icon :<Wallpaper className="text-accent scale-150" />
    },
    {id:2,
    title:"Je fait du Back-end ",
    description:"Je suis un développeur backend passionné par la création de systèmes robustes et évolutifs.",
    icon :<MonitorCog  className="text-accent scale-150"/>
    },
    {id:3,
    title:"Je suis passiné par le DevOps et l'automatisation",
    description:"Je suis passionné par le DevOps et l'automatisation, cherchant constamment à optimiser les processus de développement et de déploiement pour une efficacité maximale.",
    icon :<Workflow className="text-accent scale-250" />
    }
]
export function About(){

    return(
        <div className="bg-base-300 md:h-screen my-6 p-4">
            <Title title="A Propos" className="my-4 text-center w-full"/>

            <div className="flex justify-center gap-10 mt-10 flex-col md:flex-row items-center">
                <div>                    
                    <img src= {img} className="w-96 h-96 object-cover rounded-2xl" />
                </div> 
                <div className="md:ml-6 space-y-6 md:w-1/2 text-center md:text-left">
                    {aboutsection.map(about =>{
                        return (
                            <div key={about.id} className="text-center md:text-left">
                               <div className="flex items-center gap-4 mb-2">
                                    {about.icon} 
                                    <Title title={about.title}/>
                               </div>
                                <p>{about.description}</p>
                            </div>
                        )
                    })}
                </div>

            </div>
        </div>
    )
}