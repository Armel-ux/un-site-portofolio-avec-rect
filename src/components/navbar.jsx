import { Container } from "lucide-react";


export function Navbar(){

    return (
        <div className="flex justify-center md:justify-between items-center p-3 mt-1">
            <a href="#" className="flex items-center font-bold text-3xl sm:text-xl">
                <Container className="mr-2"/>
                Armel<span className="text-accent">DEV</span>
            </a>

            <ul className="hidden sm:flex space-x-4">
                <li><a href="#" className="btn text-[15px] btn-ghost">Accueil</a></li>
                <li><a href="#" className="btn text-[15px] btn-ghost">A Propos</a></li>
                <li><a href="#" className="btn text-[15px] btn-ghost">Mes Expériences</a></li>
                <li><a href="#" className="btn text-[15px] btn-ghost">Mes Projets</a></li>
            </ul>

        </div>
    )
}