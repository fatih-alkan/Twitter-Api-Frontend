import { Heart, MessageCircle, Repeat2, Trash2 } from "lucide-react";
import { useState, useEffect } from "react";
import CommentSection from "./CommentSection";
import { useNavigate } from "react-router-dom";

export default function TweetCard({
    content,
    userName,
    firstName,
    lastName,
    createdAt,
    retweet = 0,
    comment = 0,
    tweetId,
    tweetUserId,
    onDelete,
    onRetweet
}) {
    const [showComments, setShowComments] = useState(false);
    const user = JSON.parse(localStorage.getItem("user"));

    const [commentCount, setCommentCount] = useState(0);
    const [retweetCount, setRetweetCount] = useState(retweet);
    const [likeCount, setLikeCount] = useState(0);
    const [liked, setLiked] = useState(false);
    const [retweeted, setRetweeted] = useState(false);
    const [retweetId, setRetweetId] = useState(null);
    const navigate = useNavigate();
    useEffect(() => {
        if (!user) return;
        const fetchCommentCount = async () => {
            try {
                const res = await fetch(`http://localhost:3000/comment/tweet/${tweetId}`, {
                    headers: {
                        "Authorization": "Basic " + btoa(`${user.username}:${user.password}`),
                    },
                });
                if (!res.ok) throw new Error("Yorum sayısı alınamadı");
                const data = await res.json();
                setCommentCount(data.length);
            } catch (err) {
                console.error(err);
            }
        };
        fetchCommentCount();
    }, [tweetId, user]);

    useEffect(() => {
        if (!user) return;
        const fetchLikes = async () => {
            try {
                const res = await fetch(`http://localhost:3000/like/count/${tweetId}`, {
                    headers: {
                        "Authorization": "Basic " + btoa(`${user.username}:${user.password}`),
                    },
                });
                if (!res.ok) throw new Error("Beğeni sayısı alınamadı");
                const data = await res.json();
                setLikeCount(data.count);
                setLiked(data.liked);
            } catch (err) {
                console.error(err);
            }
        };
        fetchLikes();
    }, [tweetId, user]);

    useEffect(() => {
        if (!user) return;
        const fetchRetweetInfo = async () => {
            try {
                const res = await fetch(`http://localhost:3000/retweet/count/${tweetId}`, {
                    headers: {
                        "Authorization": "Basic " + btoa(`${user.username}:${user.password}`),
                    },
                });
                if (!res.ok) throw new Error("Retweet bilgisi alınamadı");
                const data = await res.json();
                setRetweetCount(data.count);
                setRetweeted(data.retweeted);
            } catch (err) {
                console.error(err);
            }
        };
        fetchRetweetInfo();
    }, [tweetId, user]);

    const handleLike = async () => {
        if (!user) return;
        try {
            const endpoint = liked ? "dislike" : "like";
            const res = await fetch(`http://localhost:3000/${endpoint}`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": "Basic " + btoa(`${user.username}:${user.password}`),
                },
                body: JSON.stringify({ tweet_id: tweetId }),
            });
            if (!res.ok) throw new Error("Beğeni işlemi başarısız");
            setLiked(!liked);
            setLikeCount((prev) => liked ? prev - 1 : prev + 1);
        } catch (err) {
            console.error(err);
        }
    };

    const handleDelete = async () => {
        if (!window.confirm("Bu tweeti silmek istediğinizden emin misiniz?")) return;
        try {
            if (retweetId) {
                const res = await fetch(`http://localhost:3000/retweet/${retweetId}`, {
                    method: "DELETE",
                    headers: {
                        "Authorization": "Basic " + btoa(`${user.username}:${user.password}`),
                    },
                });
                if (!res.ok) throw new Error("Retweet silinemedi");
                if (onDelete) onDelete(retweetId, true);
            } else {
                const res = await fetch(`http://localhost:3000/tweet/${tweetId}`, {
                    method: "DELETE",
                    headers: {
                        "Authorization": "Basic " + btoa(`${user.username}:${user.password}`),
                    },
                });
                if (!res.ok) throw new Error("Tweet silinemedi");
                if (onDelete) onDelete(tweetId, false);
            }
        } catch (err) {
            console.error(err);
        }
    };


    const handleRetweet = async () => {
        if (!user) return;

        try {
            if (retweeted) {
                const retRes = await fetch(`http://localhost:3000/retweet`, {
                    headers: {
                        "Authorization": "Basic " + btoa(`${user.username}:${user.password}`),
                    },
                });
                const retweets = await retRes.json();
                const current = retweets.find(r => r.tweetId === tweetId);

                if (!current) {
                    console.warn("Silinecek retweet bulunamadı");
                    return;
                }

                const del = await fetch(`http://localhost:3000/retweet/${current.id}`, {
                    method: "DELETE",
                    headers: {
                        "Authorization": "Basic " + btoa(`${user.username}:${user.password}`),
                    },
                });

                if (!del.ok) throw new Error("Retweet silinemedi");
                setRetweetCount(prev => Math.max(0, prev - 1));
                setRetweeted(false);
            } else {
                const res = await fetch(`http://localhost:3000/retweet`, {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        "Authorization": "Basic " + btoa(`${user.username}:${user.password}`),
                    },
                    body: JSON.stringify({ tweet_id: tweetId }),
                });

                if (!res.ok) throw new Error("Retweet yapılamadı");

                const data = await res.json();
                setRetweetCount(prev => prev + 1);
                setRetweeted(true);
                setRetweetId(data.id);

                if (onRetweet) {
                    onRetweet({
                        id: data.id,
                        user: { userName: data.userName, id: data.userId },
                        originalTweet: {
                            tweetId: data.tweetId,
                            content: data.tweetText,
                            userName: data.userName,
                            firstName: "",
                            lastName: "",
                            createdAt: data.createdAt,
                        },
                    });
                }
            }
        } catch (err) {
            console.error(err);
        }
    };

    const formattedDate = new Date(createdAt).toLocaleString();

    return (
        <div className="w-full max-w-2xl mx-auto mt-6 bg-blue-50 dark:bg-gray-800 rounded-2xl shadow-md hover:shadow-xl transition duration-300">
            <div onClick={() => navigate("/profile")} className="p-4 sm:p-6 flex space-x-4">
                <img
                    src={`https://api.dicebear.com/8.x/initials/svg?seed=${firstName}+${lastName}`}
                    alt={userName}
                    className="cursor-pointer w-12 h-12 sm:w-14 sm:h-14 rounded-full border-2 border-blue-900 object-cover"
                />
                <div className="flex-1">
                    <div className="flex justify-between items-center">
                        <h3 className="font-bold text-blue-900 text-lg sm:text-xl">{userName}</h3>
                        <span className="text-sm text-gray-500">{formattedDate}</span>
                        {user.id === tweetUserId && (
                            <button
                                onClick={handleDelete}
                                className="cursor-pointer ml-2 text-gray-600 hover:text-red-700 transition"
                            >
                                <Trash2 size={24} />
                            </button>
                        )}
                    </div>
                    <p className="text-gray-800 dark:text-gray-200 mt-2 sm:mt-3 text-base sm:text-lg leading-relaxed">{content}</p>

                    <div className="flex justify-start space-x-6 mt-4">
                        <div
                            className={`flex items-center space-x-1 cursor-pointer transition ${liked ? "text-red-500" : "hover:text-red-500"}`}
                            onClick={handleLike}
                        >
                            <Heart size={20} />
                            <span className="text-sm">{likeCount}</span>
                        </div>
                        <div
                            className="flex items-center space-x-1 hover:text-blue-500 cursor-pointer transition"
                            onClick={() => setShowComments(!showComments)}
                        >
                            <MessageCircle size={20} />
                            <span className="text-sm">{commentCount}</span>
                        </div>
                        <div
                            className={`flex items-center space-x-1 cursor-pointer transition ${retweeted ? "text-green-600" : "hover:text-green-500"}`}
                            onClick={handleRetweet}
                        >
                            <Repeat2 size={20} />
                            <span className="text-sm">{retweetCount}</span>
                        </div>
                    </div>

                    {showComments && (
                        <CommentSection
                            tweetId={tweetId}
                            tweetUserId={tweetUserId}
                            onCommentChange={(newCount) => setCommentCount(newCount)}
                        />
                    )}
                </div>
            </div>
        </div>
    );
}
