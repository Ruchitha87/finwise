import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";

import Input from "../components/common/Input";
import Button from "../components/common/Button";
import api from "../services/api";

const Login = () => {

    const navigate = useNavigate();

    const [form, setForm] = useState({
        email: "",
        password: "",
    });

    const handleChange = (e) => {

        setForm({
            ...form,
            [e.target.name]: e.target.value,
        });

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            const response = await api.post("/auth/login", form);

            console.log(response.data);

            toast.success(response.data);

            navigate("/dashboard");

        } catch (err) {

            toast.error("Invalid Email or Password");

        }

    };

    return (

        <div className="min-h-screen bg-slate-100 flex items-center justify-center">

            <div className="bg-white shadow-2xl rounded-3xl p-10 w-full max-w-md">

                <h1 className="text-4xl font-bold text-center text-blue-600">

                    💰 FinWise

                </h1>

                <p className="text-center text-gray-500 mt-2">

                    Smart Financial Wellness Platform

                </p>

                <form
                    className="space-y-5 mt-8"
                    onSubmit={handleSubmit}
                >

                    <Input
                        name="email"
                        placeholder="Email"
                        value={form.email}
                        onChange={handleChange}
                    />

                    <Input
                        name="password"
                        type="password"
                        placeholder="Password"
                        value={form.password}
                        onChange={handleChange}
                    />

                    <Button type="submit">

                        Login

                    </Button>

                </form>

                <p className="text-center mt-6">

                    Don't have an account?

                    <Link
                        to="/register"
                        className="text-blue-600 ml-2 font-semibold"
                    >

                        Register

                    </Link>

                </p>

            </div>

        </div>

    );

};

export default Login;