import { useState } from "react";
import Sidebar from "../components/layout/Sidebar";
import Navbar from "../components/layout/Navbar";
import api from "../services/api";
import { toast } from "react-hot-toast";

const Parser = () => {

    const [sms, setSms] = useState("");
    const [result, setResult] = useState(null);
    const [loading, setLoading] = useState(false);

    const analyzeSMS = async () => {

        if (!sms) {
            toast.error("Please paste SMS");
            return;
        }

        try {

            setLoading(true);

            const response = await api.post("/parser/analyze", {
                message: sms
            });

            setResult(response.data);

            toast.success("SMS Analyzed");

        } catch (err) {

            console.log(err);
            toast.error("Analysis failed");

        } finally {
            setLoading(false);
        }
    };

    return (

        <div className="flex">

            <Sidebar />

            <div className="flex-1 bg-slate-100 min-h-screen p-8">

                <Navbar />

                {/* INPUT BOX */}
                <div className="bg-white p-6 rounded-2xl shadow mt-8">

                    <h2 className="text-2xl font-bold mb-4">
                        📱 SMS Parser
                    </h2>

                    <textarea
                        className="w-full border p-3 rounded-lg"
                        rows="4"
                        placeholder="Paste SMS here..."
                        value={sms}
                        onChange={(e) => setSms(e.target.value)}
                    />

                    <button
                        onClick={analyzeSMS}
                        className="mt-4 bg-blue-600 text-white px-6 py-2 rounded-lg"
                    >
                        {loading ? "Analyzing..." : "Analyze SMS"}
                    </button>

                </div>

                {/* RESULT */}
                {result && (
                    <div className="bg-white p-6 rounded-2xl shadow mt-6">

                        <h2 className="text-xl font-bold mb-4">
                            Extracted Data
                        </h2>

                        <p>🏪 Merchant: {result.merchant}</p>
                        <p>💰 Amount: ₹{result.amount}</p>
                        <p>📂 Category: {result.category}</p>
                        <p>💳 Payment: {result.paymentMethod}</p>
                        <button
                            onClick={async () => {

                                try {

                                    await api.post("/expenses", {
                                        merchant: result.merchant,
                                        amount: result.amount,
                                        category: result.category,
                                        paymentMethod: result.paymentMethod,
                                        description: "From SMS Parser",
                                        source: "SMS"
                                    });

                                    toast.success("Expense Saved!");

                                } catch (err) {

                                    toast.error("Save Failed");
                                    console.log(err);

                                }

                            }}
                            className="mt-4 bg-green-600 text-white px-6 py-2 rounded-lg"
                        >

                            Save as Expense

                        </button>
                    </div>

                )}

            </div>

        </div>

    );
};

export default Parser;