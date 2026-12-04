"use client";
import { Lock, Mail, User } from "lucide-react"
import { ChangeEvent, SubmitEvent, useState } from "react"
import Input from "@/components/input"
import Button from "@/components/button"


export default function Login() {
    const [user, setUser] = useState({ username: '', password: '' })
    const [errors, setErrors] = useState({ username: '', password: '' })
    const [showLoader, setShowLoader] = useState(false);

    const handleChange = (e: ChangeEvent<HTMLInputElement>): void => {
        const { name, value } = e.target
        setUser({ ...user, [name]: value });
        setErrors({ ...errors, [name]: '' });
    }

    const handleSubmit = (event: SubmitEvent<HTMLFormElement>): void => {
        event.preventDefault()

        let newErrors = { username: '', password: '' }

        if (!user.username.trim()) {
            newErrors.username = 'Please enter a valid username.'
        };

        if (!user.password.trim()) {
            newErrors.password = 'Please enter a valid password.'
        };

        if (newErrors.username || newErrors.password) {
            setErrors(newErrors)
            return
        }

        setShowLoader(true)

        setTimeout(() => {
            setShowLoader(false)
            console.log('Login successful: ', user)
            alert('Login Successful!')
        }, 2000)
    }

    return (
        <html lang="en">
            <head>
                
            </head>
            <div className="flex min-h-screen items-center justify-center bg-linear-to-bl from-violet-500 to-fuchsia-500">
                <div className="w-full max-w-md rounded-lg bg-white p-6">
                    <h2 className="mb-8 text-center text-2xl font-semibold text-black"> Login </h2>
                    <form onSubmit={handleSubmit} className="">
                        <Input
                            type="username"
                            label="Username"
                            name="username"
                            placeholder="Please enter your username"
                            value={user.username}
                            onChange={handleChange}
                            error={errors.username}
                            icon={<User size={20} />}
                        />
                        <div>
                            <Input
                                type="password"
                                label="Password"
                                name="password"
                                placeholder="Please enter your password"
                                value={user.password}
                                onChange={handleChange}
                                error={errors.password}
                                icon={<Lock size={20} />}
                            />
                        </div>
                        <Button text="Sign in" loading={showLoader} disabled={showLoader} />
                    </form>
                </div>
            </div>
        </html>
    )
}