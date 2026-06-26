import { useEffect, useState } from "react";

import Sidebar from "../components/layout/Sidebar";
import Navbar from "../components/layout/Navbar";
import ExpenseTable from "../components/expense/ExpenseTable";
import HealthCard from "../components/dashboard/HealthCard";
import BudgetCard from "../components/dashboard/BudgetCard";

import api from "../services/api";

const Dashboard = () => {

    const [dashboard, setDashboard] = useState(null);
    const [expenses, setExpenses] = useState([]);

    useEffect(() => {
        fetchDashboard();
        fetchExpenses();
    }, []);

    const fetchDashboard = async () => {
        try {
            const response = await api.get("/dashboard");
            setDashboard(response.data);
        } catch (error) {
            console.log("Dashboard error:", error);
        }
    };

    const fetchExpenses = async () => {
        try {
            const res = await api.get("/expenses");
            setExpenses(res.data);
        } catch (err) {
            console.log("Expenses error:", err);
        }
    };
    const deleteExpense = async (id) => {
        try {
            await api.delete(`/expenses/${id}`);
            fetchExpenses();
            fetchDashboard();
        } catch (err) {
            console.log(err);
        }
    };
    return (
        <div className="flex">
            <div className="sticky top-0 z-50">
                <Sidebar />
            </div>

            <div className="flex-1 bg-slate-100 min-h-screen p-8">

                <div className="sticky top-0 z-50">
                    <Navbar />
                </div>

                {/* HEALTH CARD - SAFE */}
                <div className="grid grid-cols-2 gap-6 mt-8">

                    <div className="bg-white p-4 rounded-lg shadow">
                        Health Score: {dashboard?.healthScore ?? 0}
                    </div>
                    <BudgetCard
                        totalBudget={dashboard?.totalBudget ?? 0}
                        totalExpenses={dashboard?.totalExpenses ?? 0}
                        remainingBudget={dashboard?.remainingBudget ?? 0}
                    />

                </div>

                {/* EXPENSE TABLE SAFE GUARD */}
                {expenses && expenses.length > 0 ? (
                    <ExpenseTable
                        expenses={expenses}
                        onDelete={deleteExpense}
                    />
                ) : (
                    <div className="mt-8 text-gray-500">
                        No expenses found
                    </div>
                )}

            </div>
        </div>
    );
};

export default Dashboard;