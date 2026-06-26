import { Link } from "react-router-dom";
import {
    LayoutDashboard,
    Receipt,
    Wallet,
    MessageSquare,
    LogOut
} from "lucide-react";

const Sidebar = () => {

    return (

        <div className="w-64 h-screen bg-slate-900 text-white p-6">

            <h1 className="text-3xl font-bold mb-10">

                💰 FinWise

            </h1>

            <nav className="space-y-5">

                <Link
                    to="/dashboard"
                    className="flex items-center gap-3 hover:text-blue-400"
                >

                    <LayoutDashboard size={20}/>

                    Dashboard

                </Link>

                <Link
                    to="/expenses"
                    className="flex items-center gap-3 hover:text-blue-400"
                >

                    <Receipt size={20}/>

                    Expenses

                </Link>

                <Link
                    to="/budget"
                    className="flex items-center gap-3 hover:text-blue-400"
                >

                    <Wallet size={20}/>

                    Budget

                </Link>

                <Link
                    to="/parser"
                    className="flex items-center gap-3 hover:text-blue-400"
                >

                    <MessageSquare size={20}/>

                    SMS Parser

                </Link>

                <Link
                    to="/login"
                    className="flex items-center gap-3 hover:text-red-400"
                >

                    <LogOut size={20}/>

                    Logout

                </Link>

            </nav>

        </div>

    );

};

export default Sidebar;