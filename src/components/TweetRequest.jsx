import { useState } from "react";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useNavigate } from "react-router-dom";
export default function TweetRequest({ onTweet }) {
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const handleSubmit = async (e) => {
    e.preventDefault();
    const user = JSON.parse(localStorage.getItem("user"));
    if (!user?.username || !user?.password) {
      toast.error("🚫 Kullanıcı bilgileri eksik! Lütfen tekrar giriş yapın.");
      return;
    }
    if (!content.trim()) {
      toast.warn("⚠️ Tweet boş olamaz!");
      return;
    }

    try {
      setLoading(true);
      const response = await fetch("http://localhost:3000/tweet", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": "Basic " + btoa(`${user.username}:${user.password}`),
        },
        body: JSON.stringify({ content }),
      });

      if (!response.ok) throw new Error("Tweet gönderilemedi");

      const newTweet = await response.json();
      toast.success("✅ Tweet paylaşıldı!");
      setContent("");

      if (onTweet) onTweet(newTweet);
    } catch (err) {
      console.error(err);
      toast.error("🚫 Tweet gönderilirken hata oluştu!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-xl mx-auto mt-8 shadow-lg rounded-lg overflow-hidden">
      <div className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700 p-4">
        <form className="flex space-x-3" onSubmit={handleSubmit}>
          <img
            onClick={() => navigate("/profile")}
            src={`https://api.dicebear.com/8.x/initials/svg?seed=${
              JSON.parse(localStorage.getItem("user"))?.firstName || "U"
            }+${JSON.parse(localStorage.getItem("user"))?.lastName || "S"}`}
            alt="User"
            className="cursor-pointer w-10 h-10 rounded-full object-cover border-2 border-blue-900"
          />
          <div className="flex-1">
            <textarea
              placeholder="Neler oluyor?"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="w-full resize-none border-none focus:ring-0 text-gray-900 dark:text-gray-100 bg-transparent text-lg placeholder-gray-500 outline-none"
              rows="3"
            />
            <div className="flex justify-between items-center mt-2">
              <div className="flex space-x-3 text-blue-500"></div>
              <button
                type="submit"
                disabled={loading}
                className="cursor-pointer bg-[#1c398e] text-white font-semibold px-4 py-1.5 rounded-full disabled:opacity-50 hover:border-2 hover:border-blue-900 hover:text-blue-900 hover:bg-white"
              >
                {loading ? "Gönderiliyor..." : "Tweetle"}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
