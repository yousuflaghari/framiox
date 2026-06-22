import Navbar from "./components/layout/Navbar";
import Hero from "./components/home/Hero";
import Footer from "./components/layout/Footer";

const Home = () => {
  return (
    <div className="min-h-screen bg-[#00c4a0] flex flex-col font-sans select-none">
      <Navbar />

      <Hero />

      <Footer />
    </div>
  );
};
export default Home;
