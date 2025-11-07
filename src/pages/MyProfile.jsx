import About from "../components/About";
import MyTweets from "../components/MyTweets";
import Header from "../layout/Header";

export default function MyProfile(){
    return (
        <>
        <Header/>
        <div className="flex">
            <About/>
            <MyTweets/>
        </div>
        
        </>
    )
}