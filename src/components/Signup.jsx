import axios from 'axios'
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

const Signup = () => {
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const navigate = useNavigate()

    const handleSubmit = async (e) => {
        e.preventDefault()

        try {
            const response = await axios.post('http://localhost:3000/api/v1/auth/signup', { name, email, password })
            console.log(response.data)
            navigate('/login')
            setName('')
            setEmail('')
            setPassword('')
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
                    Signup
                </h2>
                <input
                    type="text"
                    placeholder="Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="p-2 border border-gray-600 rounded-md outline-none focus:ring-2 focus:ring-blue-400 bg-gray-800 text-white placeholder-gray-400 transition duration-300"
                />
                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="p-2 border border-gray-600 rounded-md outline-none focus:ring-2 focus:ring-blue-400 bg-gray-800 text-white placeholder-gray-400 transition duration-300"
                />
                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="p-2 border border-gray-600 rounded-md outline-none focus:ring-2 focus:ring-blue-400 bg-gray-800 text-white placeholder-gray-400 transition duration-300"
                />
                <input
                    type="submit"
                    value="Signup"
                    className="bg-blue-500 text-white py-2 rounded-md cursor-pointer hover:bg-blue-600 transition duration-300 shadow-md hover:shadow-blue-500/50"
                />
                <p className="text-center text-gray-400">
                    Already have an account?{" "}
                    <Link to="/login" className="text-blue-400 hover:underline hover:text-blue-300 transition duration-300">
                        Login
                    </Link>
                </p>
            </form>
        </section>
    )
}

export default Signup
