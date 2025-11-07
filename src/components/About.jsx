import { useEffect, useState } from "react";

export default function About() {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const storedUser = JSON.parse(localStorage.getItem("user"));
        if (!storedUser || !storedUser.id) {
            setError("Giriş yapılmamış!");
            setLoading(false);
            return;
        }

        const fetchUser = async () => {
            try {
                const response = await fetch(`http://localhost:3000/users/${storedUser.id}`);
                if (!response.ok) throw new Error("Sunucudan geçerli yanıt alınamadı.");

                const data = await response.json();
                setUser(data);
            } catch (err) {
                setError("Kullanıcı bilgileri alınırken hata oluştu!");
            } finally {
                setLoading(false);
            }
        };

        fetchUser();
    }, []);

    if (loading) return <p className="text-center mt-10">Yükleniyor...</p>;
    if (error) return <p className="text-center mt-10 text-red-500">{error}</p>;

    return (
        <div className="h-screen bg-gray-50 border-r border-gray-200 flex flex-col justify-start items-start p-6 w-full sm:w-80 pt-8">
            {user && (
                <>
                    <div onClick={() => navigate("/profile")} className="cursor-pointer flex items-center gap-2 pb-4">
                        <img
                            src={`https://api.dicebear.com/8.x/initials/svg?seed=${user.firstName}+${user.lastName}`}
                            alt="user avatar"
                            className="w-10 h-10 rounded-full border-2 border-blue-900"
                        />
                        <span className="font-semibold text-blue-900">
                            {user.firstName} {user.lastName}
                        </span>
                    </div>
                    <div className="bg-white shadow-md rounded-xl p-5 w-full space-y-3">
                        <p className="text-gray-700">
                            <strong>Username:</strong> {user.userName}
                        </p>
                        <p className="text-gray-700">
                            <strong>First Name:</strong> {user.firstName}
                        </p>
                        <p className="text-gray-700">
                            <strong>Last Name:</strong> {user.lastName}
                        </p>
                        <p className="text-gray-700">
                            <strong>Email:</strong> {user.email}
                        </p>
                    </div>
                </>
            )}
        </div>
    );
}
