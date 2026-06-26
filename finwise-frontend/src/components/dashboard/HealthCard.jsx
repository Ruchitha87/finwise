const HealthCard = ({ health }) => {

    if (health === null || health === undefined) {
        return (
            <div className="bg-white rounded-2xl shadow-lg p-6">
                <h2 className="text-lg font-semibold text-gray-500">
                    ❤️ Financial Health
                </h2>
                <p className="text-gray-400 mt-2">
                    No data available
                </p>
            </div>
        );
    }

    return (

        <div className="bg-white rounded-2xl shadow-lg p-6">

            <h2 className="text-lg font-semibold text-gray-500">
                ❤️ Financial Health
            </h2>

            <h1 className="text-5xl font-bold mt-4">
                {health}
            </h1>

            <p className="text-gray-500 mt-2">
                Health Score
            </p>

        </div>
    );
};

export default HealthCard;