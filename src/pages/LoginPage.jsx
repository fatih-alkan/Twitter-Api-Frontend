import Footer from "../layout/Footer";
import Header from "../layout/Header";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function LoginPage() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        username: "",
        password: "",
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const response = await fetch("http://localhost:3000/auth/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData),
            });

            if (!response.ok) {
                toast.error("❌ Kullanıcı adı veya şifre hatalı!");
                return;
            }

            const data = await response.json();

            localStorage.setItem("user", JSON.stringify({
                id: data.id,
                username: data.username,
                firstName: data.firstName,
                lastName: data.lastName,
                password: formData.password
            }));

            toast.success("✅ Giriş başarılı!");
            setTimeout(() => navigate("/home"), 1500);
        } catch (err) {
            toast.error("🚫 Sunucuya bağlanılamadı!");
            console.error(err);
        }
    };



    return (
        <>
            <Header />
            <div className="max-w-md mx-auto mt-16">
                <h1 className="text-5xl font-bold text-center mb-2">Login</h1>
                <div className="text-center mb-8">
                    <a>
                        Don't have an account?{" "}
                        <span
                            onClick={() => navigate("/register")}
                            className="text-blue-500 font-semibold cursor-pointer hover:text-blue-400"
                        >
                            Register
                        </span>
                    </a>
                </div>

                <form className="space-y-4" onSubmit={handleSubmit}>
                    {/* Username */}
                    <div>
                        <input
                            type="text"
                            name="username"
                            value={formData.username}
                            onChange={handleChange}
                            placeholder="Username"
                            className="border p-2 w-full"
                            required
                        />
                    </div>

                    {/* Password */}
                    <div>
                        <input
                            type="password"
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                            placeholder="Password"
                            className="border p-2 w-full"
                            required
                        />
                    </div>

                    {/* Remember Me */}
                    <div className="flex items-center space-x-2">
                        <input type="checkbox" id="rememberMe" />
                        <label htmlFor="rememberMe">Remember Me</label>
                    </div>

                    <button
                        type="submit"
                        className="hover:bg-white hover:text-blue-900 hover:border-2 cursor-pointer bg-blue-900 text-white p-2 w-full disabled:bg-gray-400"
                    >
                        Login
                    </button>
                </form>
            </div>
            <Footer />
        </>
    );
}
