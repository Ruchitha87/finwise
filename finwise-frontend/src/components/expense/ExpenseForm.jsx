import { useState } from "react";
import { toast } from "react-hot-toast";

import Input from "../common/Input";
import Button from "../common/Button";
import api from "../../services/api";

const ExpenseForm = ({ onExpenseAdded }) => {

    const [expense, setExpense] = useState({
        merchant: "",
        amount: "",
        category: "FOOD",
        paymentMethod: "UPI",
        description: "",
        source: "MANUAL"
    });

    const handleChange = (e) => {

        setExpense({
            ...expense,
            [e.target.name]: e.target.value
        });

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            await api.post("/expenses", expense);

            toast.success("Expense Added Successfully");

            setExpense({
                merchant: "",
                amount: "",
                category: "FOOD",
                paymentMethod: "UPI",
                description: "",
                source: "MANUAL"
            });

            if (onExpenseAdded) {
                onExpenseAdded();
            }

        } catch (error) {

            toast.error("Failed to Add Expense");

            console.log(error);

        }

    };

    return (

        <form
            onSubmit={handleSubmit}
            className="bg-white rounded-2xl shadow-lg p-6 mt-8 space-y-4"
        >

            <h2 className="text-2xl font-bold">

                Add Expense

            </h2>

            <Input
                name="merchant"
                placeholder="Merchant"
                value={expense.merchant}
                onChange={handleChange}
            />

            <Input
                name="amount"
                type="number"
                placeholder="Amount"
                value={expense.amount}
                onChange={handleChange}
            />

            <Input
                name="description"
                placeholder="Description"
                value={expense.description}
                onChange={handleChange}
            />

            <Button type="submit">

                Add Expense

            </Button>

        </form>

    );

};

export default ExpenseForm;