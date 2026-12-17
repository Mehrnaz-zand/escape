import "./home.scss";
import Hero from "../../components/Hero/Hero";
import Searchbar from "../../components/Searchbar/Searchbar";
import PopularDestinations from "../../components/PopularDestinations/PopularDestinations";
import ArrowButton from "../../components/ArrowButton/ArrowButton";

const Home = () => {
  return (
    <div className="container home">
      <Hero />
      <Searchbar />
      <hr />
      <PopularDestinations />
      <ArrowButton text="View More"/>
    </div>
  );
};

export default Home;
