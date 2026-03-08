import type { ReactNode } from "react"
import { createPortal } from "react-dom"

type LogoutModalProps = {
    isOpen: boolean
    onClose: () => void
    onConfirm: () => void
    children?: ReactNode
}

const LogoutModal = ({ isOpen, onClose, onConfirm, children }: LogoutModalProps) => {
    if (!isOpen) return null

    return createPortal(
        <div className="modal-overlay">
            <div className="modal-content bg-dark text-light p-4 rounded">
                {children}
                <div className="mt-3 text-end">
                    <h1>Hello</h1>
                    <button className="btn btn-secondary me-2" onClick={onClose}>
                        Cancel
                    </button>
                    <button className="btn btn-danger" onClick={onConfirm}>
                        Logout
                    </button>
                </div>
            </div>
        </div>,
        document.body
    )
}

export default LogoutModal