import { Link } from "react-router-dom"
type ButtonProps = {
    text: string
    className?: string,
    url: string
}

const Button = ({ text, className, url = "" }: ButtonProps) => {
    return (
        <>
            <Link className={`btn ${className}`} to={url}>{text}</Link>
        </>
    )
}

export default Button
