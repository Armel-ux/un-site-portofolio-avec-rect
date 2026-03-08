/**
 * 
 * @component
 * @param {object} props
 * @param {string} props.title - le titre
 * @returns {JSX.Element}
 */
export function Title ({title}){

    return <h1 className="text-center text-3xl text-accent font-bold">{title}</h1>

}