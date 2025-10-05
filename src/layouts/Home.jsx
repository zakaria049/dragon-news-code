import { Outlet } from "react-router"
import Header from "../components/Header";
import LetestNews from "../components/LatestNews";
import Navbar from "../components/Navbar";

  const Home = () => {
    return  <div>
        <headers>
            <Header></Header>
            <section className="w-11/12 mx-auto my-3">
                <LetestNews></LetestNews>
            </section>
            <nav className="w-11/12 mx-auto my-3">
                <Navbar></Navbar>
            </nav>
        </headers>
        <main  className="grid place-content-center  gap-4">
            <section className="left_nav">Left Nav</section>
            <section className="main_nav"><Outlet></Outlet></section>
            <section className="right_nav">Right Nav</section>
        </main>
    </div> }

export default Home;