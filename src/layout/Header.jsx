import aslan from "../../public/aslan.png";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

export default function Header() {
    const navigate = useNavigate();
    const [user, setUser] = useState(null);

    useEffect(() => {
        const storedUser = localStorage.getItem("user");
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
    }, []);

    const handleLogout = () => {
        localStorage.removeItem("user");
        setUser(null);
        navigate("/login");
    };
    let isAuthenticated = false;
    if(user !== null){
        isAuthenticated = true;
    } else {
        isAuthenticated = false;
    }

    return (
        <div className="h-16 flex justify-around gap-4 bg-blue-300">
            <div
                onClick={() => navigate(isAuthenticated ? "/home" : "/")}
                className="cursor-pointer w-full flex justify-center items-center"
            >
                <img className="max-sm:w-12 w-16" src={aslan} alt="logo" />
            </div>

            <div className="w-full flex items-center justify-center">
                <h1 className="max-sm:text-xl max-md:text-2xl text-3xl text-blue-900 font-bold text-center">
                    Twitter Api
                </h1>
            </div>

            <div className="w-full flex items-center justify-center gap-4">
                {user && (
                    <>
                        <div onClick={() => navigate("/profile")} className="cursor-pointer flex items-center gap-2">
                            <img
                                src={`https://api.dicebear.com/8.x/initials/svg?seed=${user.firstName}+${user.lastName}`}
                                alt="user avatar"
                                className="w-10 h-10 rounded-full border-2 border-blue-900"
                            />
                            <span className="font-semibold text-blue-900">
                                {user.firstName} {user.lastName}
                            </span>
                        </div>
                        <button
                            onClick={handleLogout}
                            className="cursor-pointer max-sm:text-sm border-2 py-2 px-4 rounded-2xl font-bold border-blue-900 text-blue-900 hover:text-white hover:bg-blue-900"
                        >
                            Logout
                        </button>
                    </>
                )}
            </div>
        </div>
    );
}
