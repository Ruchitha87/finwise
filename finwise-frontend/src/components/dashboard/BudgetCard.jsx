const BudgetCard = ({ totalBudget, totalExpenses, remainingBudget }) => {

    const budgetUsagePercentage =
        totalBudget > 0
            ? ((totalExpenses / totalBudget) * 100).toFixed(1)
            : 0;

    return (

        <div className="bg-white rounded-2xl shadow-lg p-6">

            <h2 className="text-lg font-semibold text-gray-500">
                💰 Budget Overview
            </h2>

            <div className="mt-5 space-y-3">

                <p>
                    Budget:
                    <span className="font-bold ml-2">
                        ₹{totalBudget}
                    </span>
                </p>

                <p>
                    Expenses:
                    <span className="font-bold ml-2">
                        ₹{totalExpenses}
                    </span>
                </p>

                <p>
                    Remaining:
                    <span className="font-bold ml-2 text-green-600">
                        ₹{remainingBudget}
                    </span>
                </p>

                <p>
                    Used:
                    <span className="font-bold ml-2">
                        {budgetUsagePercentage}%
                    </span>
                </p>

            </div>

        </div>
    );
};

export default BudgetCard;