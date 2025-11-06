import { useState, useEffect } from "react";
import TweetRequest from "./TweetRequest";
import TweetList from "./TweetList";

export default function Content() {
    const [tweets, setTweets] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchTweets = async () => {
            try {
                const user = JSON.parse(localStorage.getItem("user"));
                if (!user) return;

                const [tweetRes, retweetRes] = await Promise.all([
                    fetch(`http://localhost:3000/tweet`, {
                        headers: { "Authorization": "Basic " + btoa(`${user.username}:${user.password}`) },
                    }),
                    fetch(`http://localhost:3000/retweet`, {
                        headers: { "Authorization": "Basic " + btoa(`${user.username}:${user.password}`) },
                    }),
                ]);

                if (!tweetRes.ok || !retweetRes.ok) throw new Error("Veriler alınamadı");

                const [tweetData, retweetData] = await Promise.all([tweetRes.json(), retweetRes.json()]);

                const formattedRetweets = retweetData.map(r => ({
                    id: r.id,
                    user: { userName: r.userName, firstName: r.firstName, lastName: r.lastName, id: r.userId },
                    originalTweet: {
                        tweetId: r.tweetId,
                        content: r.tweetText,
                        userName: r.originalUserName || r.userName,
                        firstName: r.originalFirstName || "",
                        lastName: r.originalLastName || "",
                        createdAt: r.createdAt,
                        userId: r.originalUserId,
                    },
                    createdAt: r.createdAt,
                }));

                const combined = [...tweetData, ...formattedRetweets];
                combined.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
                setTweets(combined);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        fetchTweets();
        
        const interval = setInterval(fetchTweets, 2000);
        return () => clearInterval(interval);
    }, []);


    const handleNewTweet = (newTweet) => {
        setTweets((prevTweets) => [newTweet, ...prevTweets]);
    };

    const handleDeleteTweet = (id, isRetweet = false) => {
        setTweets((prevTweets) =>
            prevTweets.filter((t) => {
                if (isRetweet) return t.id !== id;
                return t.tweetId !== id;
            })
        );
    };


    const handleNewRetweet = (retweet) => {
        setTweets((prev) => [retweet, ...prev]);
    };

    return (
        <>
            <TweetRequest onTweet={handleNewTweet} />
            <TweetList
                tweets={tweets}
                loading={loading}
                onDelete={handleDeleteTweet}
                onRetweet={handleNewRetweet}
            />
        </>
    );
}
