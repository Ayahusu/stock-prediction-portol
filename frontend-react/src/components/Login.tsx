import { useContext, useState } from "react"
import axios from "axios"
import { useNavigate } from "react-router-dom"
import { AuthContext } from "../AuthProvider"

type UserForm = {
    username: string,
    password: string
}
const Login = () => {
    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')
    const [loding, setLoding] = useState(false)
    const [error, setError] = useState<string | null>(null)
    const navigate = useNavigate()
    const auth = useContext(AuthContext);

    if (!auth) {
        throw new Error("AuthContext must be used within an AuthProvider");
    }

    const { setLoggedIn } = auth;

    const handleLogin = async (e: React.SyntheticEvent<HTMLFormElement>) => {
        e.preventDefault()
        setLoding(true);

        const userData: UserForm = {
            username,
            password
        }
        try {
            const response = await axios.post(`http://localhost:8000/api/v1/token/`, userData)
            localStorage.setItem('accessToken', response.data.access);
            localStorage.setItem('refreshToken', response.data.refresh);
            console.log("Login in Successfull")
            setLoggedIn(true)
            navigate("/dashboard")
        } catch (error: unknown) {
            setError("Invalid credentials");
            setPassword('');
        } finally {
            setLoding(false)
        }
    }
    return (
        <>
            <div className="container">
                <div className="row justify-content-center">
                    <div className="col-md-6 bg-light-dark p-5 rounded">
                        <h3 className="text-light text-center mb-3">Login to our portol</h3>
                        <form onSubmit={handleLogin}>
                            <input type="text" value={username} onChange={e => setUsername(e.target.value)} className="form-control mb-3" placeholder="username" />
                            <input type="password" value={password} onChange={e => setPassword(e.target.value)} className="form-control mb-3" placeholder="password" />
                            <small>{error && <div className="text-danger mb-3">{error}</div>}</small>
                            {loding ? (
                                <button type="submit" className="btn btn-info d-block mx-auto mt-4" disabled>Logging in...</button>
                            ) : (<button type="submit" className="btn btn-info d-block mx-auto mt-4">Login</button>)}
                        </form>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Login
