import useAuthStore from "../../store/authStore";

const Navbar = () => {

    const user = useAuthStore((state) => state.user);

    return (

        <div className="h-16 bg-white border-b flex items-center justify-between px-6">

            <div>

                <h2 className="text-xl font-semibold">

                    Dashboard

                </h2>

            </div>

            <div className="flex items-center gap-3">

                <div className="text-right">

                    <p className="font-semibold">

                        {user?.name}

                    </p>

                    <small className="text-gray-500">

                        {user?.role}

                    </small>

                </div>

                <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center">

                    {user?.name?.charAt(0)}

                </div>

            </div>

        </div>

    );

};

export default Navbar;