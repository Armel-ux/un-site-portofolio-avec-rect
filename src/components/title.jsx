/**
 * 
 * @component
 * @param {object} props
 * @param {string} props.title - le titre a afficher
 * @returns {JSX.Element}
 */
export function Title ({title,...props}){

    return <h1 {...props} className={`text-3xl text-accent font-bold ${props.className || ''}`}>{title}</h1>

}