import TweetCard from "./TweetCard";

export default function RetweetCard({ retweeter, originalTweet, onDelete, onRetweet }) {
    return (
        <div className="w-full max-w-2xl mx-auto mt-6 border-l-4 border-green-500 bg-green-50 dark:bg-gray-700 rounded-2xl shadow-md p-4">
            <p className="text-sm text-gray-700 dark:text-gray-300 mb-2">
                Retweetledi: <span className="font-semibold">{retweeter.firstName} {retweeter.lastName}</span>
            </p>
            <TweetCard
                {...originalTweet}
                tweetUserId={originalTweet.userId}
                onDelete={onDelete}   
                onRetweet={onRetweet}
            />
        </div>
    );
}

