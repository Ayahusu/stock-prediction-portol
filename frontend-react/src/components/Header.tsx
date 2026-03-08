import { Link } from "react-router-dom"
import Button from "./Button"
import { AuthContext } from "../AuthProvider";
import { useContext } from "react";
import { useNavigate } from "react-router-dom";

const Header = () => {
    const navigate = useNavigate()
    const auth = useContext(AuthContext);

    if (!auth) {
        throw new Error("AuthContext must be used within an AuthProvider");
    }

    const handleLogout = () => {
        localStorage.removeItem('accessToken')
        localStorage.removeItem('refreshToken')

        setLoggedIn(false);
        console.log("Logged Out....")
        navigate("/login")

    }

    const { isLoggedIn, setLoggedIn } = auth;
    return (
        <>
            <nav className="navbar container pt-3 pb-3 align-items-start">
                <Link className="navbar-brand text-light" to={"/"}>Stock Prediction Portol</Link>

                <div>
                    {isLoggedIn ? (<>
                        <Button text='Dashboard' className="btn-info" url="/dashboard" />
                        &nbsp;
                        <button className="btn btn-outline-danger" onClick={handleLogout}>Logout</button>
                    </>
                    ) : (
                        <>
                            <Button text='Login' className="btn-outline-info" url="/login" />
                            &nbsp;
                            <Button text='Register' className='btn-info' url="/register" />
                        </>)}
                </div>
            </nav >

        </>
    )
}

export default Header
