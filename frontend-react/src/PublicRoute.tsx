import { useContext } from "react"
import { AuthContext } from "./AuthProvider"
import { Navigate } from "react-router-dom"
import type { ReactNode } from "react"

type PublicRouteProps = {
    children: ReactNode
}

const PublicRoute = ({ children }: PublicRouteProps) => {

    const auth = useContext(AuthContext);

    if (!auth) {
        throw new Error("AuthContext must be used within an AuthProvider");
    }
    const { isLoggedIn } = auth;
    return !isLoggedIn ? (children) :
        (
            <Navigate to='/dashboard' />
        )
}

export default PublicRoute
