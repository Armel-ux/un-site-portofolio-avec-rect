import { Title } from "./title";
import img from "../assets/img.jpg"
import { Section } from "lucide-react";

const aboutsection = [
    {id:1,
    title:"Je fait du Front-end ",
    
    }
]



export function About(){

    return(
        <div className="bg-base-300 md:h-screen">
            <Title title="A Propos"/>

            <div className="flex justify-center gap-10 mt-10 ">

                <div>                    
                    <img src= {img} className="w-96 h-96 object-cover rounded-2xl" />
                </div>

                <div>
                    {aboutsection.map(about =>{
                        <Title title={about.title}/>
                        
                    })}
                </div>

            </div>
        </div>
    )
}