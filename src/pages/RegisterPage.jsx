import Footer from "../layout/Footer";
import Header from "../layout/Header";
import { toast} from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
export default function RegisterPage() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        username: "",
        firstName: "",
        lastName: "",
        email: "",
        phoneNumber: "",
        password: "",
        confirmPassword: "",
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (formData.password !== formData.confirmPassword) {
            toast.error("⚠️ Şifreler uyuşmuyor!");
            return;
        }

        try {
            const response = await fetch("http://localhost:3000/auth/register", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    user_name: formData.username,
                    first_name: formData.firstName,
                    last_name: formData.lastName,
                    email: formData.email,
                    phone_number: formData.phoneNumber,
                    password: formData.password,
                }),
            });

            if (!response.ok) {
                toast.error("❌ Kayıt başarısız! Lütfen tekrar deneyin.");
                return;
            }

            toast.success("✅ Kayıt başarılı! Giriş sayfasına yönlendiriliyorsunuz...");

            setFormData({
                username: "",
                firstName: "",
                lastName: "",
                email: "",
                phoneNumber: "",
                password: "",
                confirmPassword: "",
            });

            setTimeout(() => navigate("/login"), 2000);
        } catch (err) {
            toast.error("🚫 Sunucuya bağlanılamadı!");
        }
    };
    return (
        <>
            <Header />
            <div className="max-w-lg mx-auto mt-16">
                <h1 className="text-5xl text-center font-bold mb-2 text-gray-800">Sign Up</h1>
                <div className="text-center mb-8">
                    <a>Already a member? <span onClick={() => navigate("/login")} className="text-blue-500 font-semibold cursor-pointer hover:text-blue-400">Login</span></a>
                </div>
                <form onSubmit={handleSubmit} className="space-y-4">
                    {/* Username */}
                    <div>
                        <input
                            type="text"
                            name="username"
                            value={formData.username}
                            onChange={handleChange}
                            placeholder="Username"
                            className="border p-2 w-full"
                        />
                        <p className="text-red-500"></p>
                    </div>
                    {/* FirstName */}
                    <div>
                        <input
                            type="text"
                            name="firstName"
                            value={formData.firstName}
                            onChange={handleChange}
                            placeholder="First Name"
                            className="border p-2 w-full"
                        />
                        <p className="text-red-500"></p>
                    </div>

                    {/* LastName */}
                    <div>
                        <input
                            type="text"
                            name="lastName"
                            value={formData.lastName}
                            onChange={handleChange}
                            placeholder="First Name"
                            className="border p-2 w-full"
                        />
                        <p className="text-red-500"></p>
                    </div>

                    {/* Email */}
                    <div>
                        <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="Email"
                            className="border p-2 w-full"
                        />
                        <p className="text-red-500"></p>
                    </div>
                    {/* Phone Number */}
                    <input
                        type="text"
                        name="phoneNumber"
                        value={formData.phoneNumber}
                        onChange={handleChange}
                        placeholder="Phone Number"
                        className="border p-2 w-full"
                    />
                    {/* Password */}
                    <div>
                        <input
                            type="password"
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                            placeholder="Password"
                            className="border p-2 w-full"
                        />
                        <p className="text-red-500"></p>
                    </div>

                    {/* Confirm Password */}
                    <div>
                        <input
                            type="password"
                            name="confirmPassword"
                            value={formData.confirmPassword}
                            onChange={handleChange}
                            placeholder="Confirm Password"
                            className="border p-2 w-full"
                        />
                        <p className="text-red-500"></p>
                    </div>



                    {/* Submit Button */}
                    <button
                        type="submit"
                        className="cursor-pointer bg-blue-500 text-white p-2 w-full disabled:bg-gray-400"
                    >
                        Sign Up
                    </button>
                </form>
            </div>
            <Footer />
        </>
    )
}