import { useNavigate } from "react-router-dom"
import aslan from "../../public/aslan.png"
export default function Home(){
    const navigate = useNavigate();
    return(
        <>
        <div className="h-screen w-full bg-blue-400">
            <div className="gap-8 flex flex-col justify-between items-center">
                <div>
                    <img className="w-60 m-0 p-0" src={aslan} alt="" />
                </div>
                <div className="flex flex-col items-center">
                    <h1 className="text-4xl font-bold text-blue-900">Welcome to</h1>
                    <h1 className="text-6xl font-bold text-blue-900">Twitter Api</h1>
                </div>
                <div className="w-full flex items-center justify-center gap-2">
                <button onClick={() => navigate("/login")} className="cursor-pointer max-sm:text-sm border-2 py-2 px-4 rounded-2xl font-bold border-blue-900 text-blue-900 hover:text-white hover:bg-blue-900">Login</button>
                <span className="text-3xl text-blue-900">/</span>
                <button onClick={() => navigate("/register")} className="cursor-pointer max-sm:text-sm border-2 py-2 px-4 rounded-2xl font-bold border-blue-900 text-blue-900 hover:text-white hover:bg-blue-900">Register</button>
            </div>
            </div>
        </div>
        </>
    )
}