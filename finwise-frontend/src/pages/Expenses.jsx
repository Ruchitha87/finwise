import { useEffect, useState } from "react";

import Sidebar from "../components/layout/Sidebar";
import Navbar from "../components/layout/Navbar";
import ExpenseForm from "../components/expense/ExpenseForm";
import ExpenseTable from "../components/expense/ExpenseTable";

import api from "../services/api";

const Expenses = () => {

    const [expenses, setExpenses] = useState([]);
    const [search, setSearch] = useState("");

    useEffect(() => {
        fetchExpenses();
    }, []);

    const fetchExpenses = async () => {

        try {

            const response = await api.get("/expenses");

            setExpenses(response.data);

        } catch (error) {

            console.log(error);

        }

    };
    const filteredExpenses = expenses.filter((expense) =>
        expense.merchant.toLowerCase().includes(search.toLowerCase())
    );

    return (

        <div className="flex">

            <Sidebar />

            <div className="flex-1 bg-slate-100 min-h-screen p-8">

                <Navbar />

                <ExpenseForm onExpenseAdded={fetchExpenses} />

                <ExpenseTable
                    expenses={filteredExpenses}
                    onDelete={fetchExpenses}
                />
                <div className="mt-8">

                    <input
                        type="text"
                        placeholder="🔍 Search Merchant..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="w-full p-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
                    />

                </div>
            </div>

        </div>

    );

};

export default Expenses;