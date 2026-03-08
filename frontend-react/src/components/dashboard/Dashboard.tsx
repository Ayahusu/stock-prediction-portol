import { useEffect } from 'react'
import axiosInstance from '../axioxInstance'

const Dashboard = () => {
    useEffect(() => {
        try {
            const fetchProtectedData = async () => {
                const response = await axiosInstance.get('/protected-view/')
                console.log('Success: ', response.data);
            }

            fetchProtectedData()

        } catch (error) {
            console.error('Error fetching data', error)
        }
    }, [])
    return (
        <>
            <div className='container text-light con'>
                <h1>Dasboard</h1>
            </div>

        </>
    )
}

export default Dashboard
