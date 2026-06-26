import { Trash2 } from "lucide-react";
import { toast } from "react-hot-toast";
import api from "../../services/api";

const ExpenseTable = ({ expenses, onDelete }) => {

    if (!expenses || expenses.length === 0) {

        return (

            <div className="bg-white rounded-2xl shadow-lg p-6 mt-8">

                <h2 className="text-xl font-bold mb-4">

                    Recent Expenses

                </h2>

                <p className="text-gray-500">

                    No expenses found.

                </p>

            </div>

        );

    }

    const deleteExpense = async (id) => {

        try {

            await api.delete(`/expenses/${id}`);

            toast.success("Expense Deleted");

            onDelete();

        } catch (error) {

            toast.error("Delete Failed");

            console.log(error);

        }

    };

    return (

        <div className="bg-white rounded-2xl shadow-lg p-6 mt-8">

            <h2 className="text-xl font-bold mb-6">

                Expenses

            </h2>

            <table className="w-full">

                <thead>

                <tr className="border-b">

                    <th className="text-left py-3">Merchant</th>
                    <th>Category</th>
                    <th>Amount</th>
                    <th>Payment</th>
                    <th>Action</th>

                </tr>

                </thead>

                <tbody>

                {expenses.map((expense) => (

                    <tr
                        key={expense.id}
                        className="border-b hover:bg-slate-50"
                    >

                        <td className="py-4">

                            {expense.merchant}

                        </td>

                        <td>

                            {expense.category}

                        </td>

                        <td>

                            ₹{expense.amount}

                        </td>

                        <td>

                            {expense.paymentMethod}

                        </td>

                        <td>

                            <button
                                onClick={() =>
                                    deleteExpense(expense.id)
                                }
                                className="text-red-500 hover:text-red-700"
                            >

                                <Trash2 size={18}/>

                            </button>

                        </td>

                    </tr>

                ))}

                </tbody>

            </table>

        </div>

    );

};

export default ExpenseTable;