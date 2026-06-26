const Navbar = () => {

    const hour = new Date().getHours();

    let greeting = "Good Evening";

    if(hour < 12){

        greeting = "Good Morning";

    }else if(hour <18){

        greeting="Good Afternoon";

    }

    return (

        <div className="bg-white shadow rounded-xl p-6 flex justify-between">

            <div>

                <h2 className="text-3xl font-bold">

                    Dashboard

                </h2>

                <p className="text-gray-500">

                    {greeting} 👋

                </p>

            </div>

        </div>

    );

};

export default Navbar;