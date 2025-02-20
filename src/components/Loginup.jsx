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
            const response = await axios.post('http://localhost:3000/api/v1/auth/login', { email, password })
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
        <section className="flex justify-center items-center h-screen bg-gray-950">
            <form
                onSubmit={handleSubmit}
                className="bg-gray-900 shadow-lg rounded-lg p-8 w-96 flex flex-col gap-4 border border-gray-700"
            >
                <h2 className="text-2xl font-semibold text-center text-gray-300">
                    Login
                </h2>
                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="p-2 border rounded-md outline-none focus:ring-2 focus:ring-green-400 bg-gray-800 text-white placeholder-gray-400 transition duration-300"
                />
                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="p-2 border rounded-md outline-none focus:ring-2 focus:ring-green-400 bg-gray-800 text-white placeholder-gray-400 transition duration-300"
                />
                <input
                    type="submit"
                    value="Login"
                    className="bg-green-500 text-white py-2 rounded-md cursor-pointer hover:bg-green-600 transition duration-300 shadow-md hover:shadow-green-500/50"
                />
                <p className="text-center text-gray-400">
                    Don't have an account?{" "}
                    <Link to="/" className="text-green-400 hover:underline hover:text-green-300 transition duration-300">
                        Signup
                    </Link>
                </p>
            </form>
        </section>
    )
}

export default Loginup
