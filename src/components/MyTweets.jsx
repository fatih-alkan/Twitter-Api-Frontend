import { useEffect, useState } from "react";
import TweetList from "../components/TweetList";
import TweetRequest from "./TweetRequest";

export default function MyTweets() {
  const [tweets, setTweets] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (!user) return;

    const fetchUserTweetsAndRetweets = async () => {
      try {
        const [tweetRes, retweetRes] = await Promise.all([
          fetch(`http://localhost:3000/tweet/findByUserId/${user.id}`, {
            headers: {
              "Authorization": "Basic " + btoa(`${user.username}:${user.password}`),
            },
          }),
          fetch(`http://localhost:3000/retweet/user/${user.id}`, {
            headers: {
              "Authorization": "Basic " + btoa(`${user.username}:${user.password}`),
            },
          }),
        ]);

        if (!tweetRes.ok || !retweetRes.ok)
          throw new Error("Tweet veya retweet verileri alınamadı");

        const [tweetData, retweetData] = await Promise.all([
          tweetRes.json(),
          retweetRes.json(),
        ]);

        const formattedRetweets = retweetData.map((r) => ({
          id: r.id,
          user: {
            userName: r.userName,
            firstName: r.firstName,
            lastName: r.lastName,
            id: r.userId,
          },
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
        console.error("Tweetler yüklenemedi:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchUserTweetsAndRetweets();
  }, []);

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
    <div className="flex-1 bg-gray-50 min-h-screen p-6 overflow-y-auto">
      <TweetRequest/>
      <TweetList
        tweets={tweets}
        loading={loading}
        onDelete={handleDeleteTweet}
        onRetweet={handleNewRetweet}
      />
    </div>
  );
}
