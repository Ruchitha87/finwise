import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../components/layout/Sidebar";
import Navbar from "../components/layout/Navbar";
import api from "../services/api";
import { toast } from "react-hot-toast";

const Budget = () => {

    const [budget, setBudget] = useState("");
    const navigate = useNavigate();
    const setBudgetHandler = async () => {

        try {

            await api.post("/budgets", {
                totalBudget: Number(budget)
            });

            toast.success("Budget Saved");

// ADD THIS 👇
            navigate("/dashboard");
        } catch (err) {

            console.log(err);
            toast.error("Failed to set budget");

        }

    };

    return (

        <div className="flex">

            <Sidebar />

            <div className="flex-1 bg-slate-100 min-h-screen p-8">

                <Navbar />

                <div className="bg-white p-6 rounded-2xl shadow mt-8">

                    <h2 className="text-2xl font-bold">
                        💰 Budget Management
                    </h2>

                    <p className="text-gray-500 mt-2">
                        Set your monthly budget
                    </p>

                    <input
                        type="number"
                        className="w-full mt-5 p-3 border rounded-lg"
                        placeholder="Enter Budget"
                        value={budget}
                        onChange={(e) => setBudget(e.target.value)}
                    />

                    <button
                        onClick={setBudgetHandler}
                        className="mt-4 bg-blue-600 text-white px-6 py-2 rounded-lg"
                    >
                        Save Budget
                    </button>

                </div>

            </div>

        </div>

    );

};

export default Budget;