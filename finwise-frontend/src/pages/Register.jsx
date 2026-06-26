import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";

import Input from "../components/common/Input";
import Button from "../components/common/Button";
import api from "../services/api";

const Register = () => {

    const navigate = useNavigate();

    const [form, setForm] = useState({
        name: "",
        email: "",
        password: "",
        role: "USER",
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

            await api.post("/auth/register", form);

            toast.success("Registration Successful!");

            navigate("/login");

        } catch (err) {

            toast.error("Registration Failed");

            console.log(err);

        }

    };

    return (

        <div className="min-h-screen bg-slate-100 flex items-center justify-center">

            <div className="bg-white shadow-2xl rounded-3xl p-10 w-full max-w-md">

                <h1 className="text-4xl font-bold text-center text-blue-600">

                    💰 FinWise

                </h1>

                <p className="text-center text-gray-500 mt-2">

                    Create your account

                </p>

                <form
                    className="space-y-5 mt-8"
                    onSubmit={handleSubmit}
                >

                    <Input
                        name="name"
                        placeholder="Full Name"
                        value={form.name}
                        onChange={handleChange}
                    />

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

                        Register

                    </Button>

                </form>

                <p className="text-center mt-6">

                    Already have an account?

                    <Link
                        to="/login"
                        className="text-blue-600 ml-2 font-semibold"
                    >

                        Login

                    </Link>

                </p>

            </div>

        </div>

    );

};

export default Register;