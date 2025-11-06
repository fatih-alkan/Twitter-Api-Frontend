import { useState, useEffect } from "react";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function CommentSection({ tweetId, tweetUserId, onCommentChange }) {
    const [comments, setComments] = useState([]);
    const [commentText, setCommentText] = useState("");
    const [loading, setLoading] = useState(false);

    const [editingCommentId, setEditingCommentId] = useState(null);
    const [editingText, setEditingText] = useState("");

    const user = JSON.parse(localStorage.getItem("user"));

    const fetchComments = async () => {
        if (!user) return;
        try {
            const res = await fetch(`http://localhost:3000/comment/tweet/${tweetId}`, {
                headers: {
                    "Authorization": "Basic " + btoa(`${user.username}:${user.password}`),
                },
            });
            if (!res.ok) throw new Error("Yorumlar alınamadı");
            const data = await res.json();
            setComments(data);
            if (onCommentChange) onCommentChange(data.length);
        } catch (err) {
            console.error(err);
            toast.error(err.message);
        }
    };

    useEffect(() => {
        fetchComments();
    }, []);

    const handleCommentSubmit = async (e) => {
        e.preventDefault();
        if (!commentText.trim()) {
            toast.warn("Yorum boş olamaz!");
            return;
        }
        setLoading(true);
        try {
            const res = await fetch("http://localhost:3000/comment", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": "Basic " + btoa(`${user.username}:${user.password}`),
                },
                body: JSON.stringify({ text: commentText, tweet_id: tweetId }),
            });
            if (!res.ok) throw new Error("Yorum eklenemedi");
            const newComment = await res.json();
            setCommentText("");
            toast.success("Yorum eklendi!");
            setComments((prev) => {
                const updated = [newComment, ...prev];
                if (onCommentChange) onCommentChange(updated.length);
                return updated;
            });
        } catch (err) {
            console.error(err);
            toast.error(err.message);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (commentId) => {
        if (!window.confirm("Bu yorumu silmek istediğinizden emin misiniz?")) return;
        try {
            const res = await fetch(`http://localhost:3000/comment/${commentId}`, {
                method: "DELETE",
                headers: {
                    "Authorization": "Basic " + btoa(`${user.username}:${user.password}`),
                },
            });
            if (!res.ok) throw new Error("Yorum silinemedi");
            toast.success("Yorum silindi!");
            setComments((prev) => {
                const updated = prev.filter((c) => c.id !== commentId);
                if (onCommentChange) onCommentChange(updated.length);
                return updated;
            });
        } catch (err) {
            console.error(err);
            toast.error(err.message);
        }
    };

    const handleUpdate = async (commentId) => {
        if (!editingText.trim()) {
            toast.warn("Yorum boş olamaz!");
            return;
        }
        try {
            const res = await fetch(`http://localhost:3000/comment/${commentId}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": "Basic " + btoa(`${user.username}:${user.password}`),
                },
                body: JSON.stringify({
                    text: editingText,  
                    tweet_id: tweetId   
                }),
            });
            if (!res.ok) throw new Error("Yorum güncellenemedi");
            const updatedComment = await res.json();
            setComments((prev) =>
                prev.map((c) => (c.id === commentId ? updatedComment : c))
            );
            setEditingCommentId(null);
            setEditingText("");
            if (onCommentChange) onCommentChange(comments.length); 
            toast.success("Yorum güncellendi!");
        } catch (err) {
            console.error(err);
            toast.error(err.message);
        }
    };


    if (!user) return <p className="text-red-500">Yorum yapmak için giriş yapmalısınız.</p>;

    return (
        <div className="mt-4 border-t border-gray-300 dark:border-gray-600 pt-3">
            {/* Yeni yorum */}
            <form onSubmit={handleCommentSubmit} className="flex space-x-2 mb-3">
                <input
                    type="text"
                    value={commentText}
                    onChange={(e) => setCommentText(e.target.value)}
                    placeholder="Yorum yaz..."
                    className="flex-1 border rounded-full px-4 py-2 text-gray-900 dark:text-gray-100 bg-gray-100 dark:bg-gray-700 focus:outline-none"
                />
                <button
                    type="submit"
                    disabled={loading}
                    className="cursor-pointer bg-blue-900 text-white px-4 py-2 rounded-full disabled:opacity-50"
                >
                    {loading ? "Gönderiliyor..." : "Yorumla"}
                </button>
            </form>

            {/* Yorumlar */}
            {comments.length === 0 && <p className="text-gray-500 text-sm">Henüz yorum yok.</p>}

            {comments.map((c) => {
                const canEdit = user.id === c.userId;
                const canDelete = user.id === c.userId || user.id === tweetUserId;
                const isEditing = editingCommentId === c.id;

                return (
                    <div key={c.id} className="flex items-start space-x-3 mb-3">
                        <img
                            src={`https://api.dicebear.com/8.x/initials/svg?seed=${c.firstName}+${c.lastName}`}
                            alt={c.userName}
                            className="w-8 h-8 rounded-full border-2 border-blue-900 object-cover"
                        />
                        <div className="flex-1">
                            <div className="flex justify-between items-start">
                                <div>
                                    <span className="font-bold text-blue-900">{c.userName}</span>{" "}
                                    <span className="text-gray-500 text-sm">{c.firstName} {c.lastName}</span>

                                    {/* Inline edit */}
                                    {isEditing ? (
                                        <div className="mt-1 flex space-x-2">
                                            <input
                                                type="text"
                                                value={editingText}
                                                onChange={(e) => setEditingText(e.target.value)}
                                                className="flex-1 border rounded-full px-3 py-1 text-gray-900 dark:text-gray-100 bg-gray-100 dark:bg-gray-700"
                                            />
                                            <button
                                                onClick={() => handleUpdate(c.id)}
                                                className="cursor-pointer text-green-600 font-semibold"
                                            >
                                                Kaydet
                                            </button>
                                            <button
                                                onClick={() => {
                                                    setEditingCommentId(null);
                                                    setEditingText("");
                                                }}
                                                className="cursor-pointer text-gray-500 font-semibold"
                                            >
                                                İptal
                                            </button>
                                        </div>
                                    ) : (
                                        <p className="text-gray-700 dark:text-gray-200 text-sm mt-1">{c.text}</p>
                                    )}

                                    <span className="text-gray-400 text-xs">{new Date(c.createdAt).toLocaleString()}</span>
                                </div>
                                <div className="flex space-x-2">
                                    {canEdit && !isEditing && (
                                        <button
                                            onClick={() => {
                                                setEditingCommentId(c.id);
                                                setEditingText(c.text);
                                            }}
                                            className="cursor-pointer text-yellow-500 text-sm"
                                        >
                                            Düzenle
                                        </button>
                                    )}
                                    {canDelete && (
                                        <button
                                            onClick={() => handleDelete(c.id)}
                                            className="cursor-pointer text-red-500 text-sm"
                                        >
                                            Sil
                                        </button>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                );
            })}
        </div>
    );
}
