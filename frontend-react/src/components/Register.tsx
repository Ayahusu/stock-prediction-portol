import { useState } from "react"
import axios from "axios"

type UserForm = {
    username: string,
    email: string,
    password: string
}

type FormErrors = {
    username?: string,
    email?: string,
    password?: string
}

const Register = () => {
    const [username, setUsername] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState<FormErrors>({})
    const [success, setSuccess] = useState(false)
    const [loding, setLoding] = useState(false)

    const handleSubmit = async (e: React.SyntheticEvent<HTMLFormElement>) => {
        e.preventDefault()
        setLoding(true)

        const userData: UserForm = {
            username,
            email,
            password
        }
        console.log(userData)

        try {
            const response = await axios.post(`http://localhost:8000/api/v1/register/`, userData)
            console.log('response data :', response.data)
            setError({})
            setSuccess(true)
        } catch (error: unknown) {
            if (axios.isAxiosError(error)) {
                setError(error.response?.data)
                console.error(error.response?.data)
            } else {
                console.error(error)
            }
        } finally {
            setLoding(false)
        }
    }
    return (
        <>
            <div className="container">
                <div className="row justify-content-center">
                    <div className="col-md-6 bg-light-dark p-5 rounded">
                        <h3 className="text-light text-center mb-3">Create an Account</h3>
                        <form onSubmit={handleSubmit} >
                            <input type="text" value={username} onChange={e => setUsername(e.target.value)} className="form-control mb-3" placeholder="username" />
                            <small>{error.username && <div className="text-danger mb-3">{error.username}</div>}</small>
                            <input type="email" value={email} onChange={e => setEmail(e.target.value)} className="form-control mb-3" placeholder="email address" />
                            <small>{error.email && <div className="text-danger mb-3">{error.email}</div>}</small>
                            <input type="password" value={password} onChange={e => setPassword(e.target.value)} className="form-control mb-3" placeholder="password" />
                            <small>{error.password && <div className="text-danger">{error.password}</div>}</small>
                            {success && <div className="alert alert-success">Registration Successfull</div>}
                            {loding ? (
                                <button type="submit" className="btn btn-info d-block mx-auto mt-4" disabled>Please wait...</button>
                            ) : (<button type="submit" className="btn btn-info d-block mx-auto mt-4">Register</button>)}
                        </form>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Register
