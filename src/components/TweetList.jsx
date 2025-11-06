import TweetCard from "./TweetCard";
import RetweetCard from "./RetweetCard"; 

export default function TweetList({ tweets, loading, onDelete, onRetweet }) {
    if (loading) return <p className="text-center mt-8 text-gray-500">Tweetler yükleniyor...</p>;
    if (tweets.length === 0) return <p className="text-center mt-8 text-gray-500">Henüz tweet yok.</p>;

    return (
        <div className="flex flex-col items-center space-y-4 mt-6">
            {tweets.map((tweet) =>
                tweet.originalTweet ? (
                    <RetweetCard
                        key={tweet.id}
                        retweeter={tweet.user}
                        originalTweet={tweet.originalTweet}
                        onDelete={onDelete}
                        onRetweet={onRetweet} 
                    />
                ) : (
                    <TweetCard
                        key={tweet.tweetId || tweet.id}
                        {...tweet}
                        tweetUserId={tweet.userId}
                        onDelete={onDelete}
                        onRetweet={onRetweet} 
                    />
                )
            )}
        </div>
    );
}
