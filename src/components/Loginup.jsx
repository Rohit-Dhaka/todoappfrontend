import axios from 'axios'
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

const Loginup = () => {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const navigate = useNavigate()

    const handleSubmit = async (e) => {
        e.preventDefault()

        try {
            const response = await axios.post('https://todoappbackend-3.onrender.com/api/v1/auth/login', { email, password })
            console.log(response.data)

            if (response.data.token) {
                localStorage.setItem('token', response.data.token)
            }
            setEmail('')
            setPassword('')
            navigate('/home')
        } catch (error) {
            console.log(error)
        }
    }

    return (
        <section className="h-screen bg-gray-950 flex items-center justify-center">
            <div className="max-w-[1140px] mx-auto px-4 flex-grow flex items-center justify-center">
                <form
                    onSubmit={handleSubmit}
                    className="bg-gray-900 shadow-lg rounded-lg p-6 sm:p-8 w-full sm:w-96 flex flex-col gap-4 border border-gray-700"
                >
                    <h2 className="text-2xl font-semibold text-center text-gray-300">
                        Login
                    </h2>
                    <input
                        type="email"
                        placeholder="Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="p-2 border rounded-md outline-none focus:ring-2 focus:ring-white bg-gray-800 text-white placeholder-gray-400 transition duration-300"
                    />
                    <input
                        type="password"
                        placeholder="Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="p-2 border rounded-md outline-none focus:ring-2 focus:ring-white bg-gray-800 text-white placeholder-gray-400 transition duration-300"
                    />
                    <input
                        type="submit"
                        value="Login"
                        className="bg-white text-gray-900 py-2 rounded-md cursor-pointer hover:bg-gray-200 transition duration-300"
                    />
                    <p className="text-center text-gray-400">
                        Don't have an account?{" "}
                        <Link to="/signup" className="text-white hover:underline">
                            Signup
                        </Link>
                    </p>
                </form>
            </div>
        </section>
    )
}

export default Loginup
