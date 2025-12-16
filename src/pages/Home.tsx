import Hero from '../components/Hero';
import ExploreBanner from '../components/ExploreBanner';
import Services from '../components/Services';
import AdventureBanner from '../components/AdventureBanner';
import StatsAndQuotes from '../components/StatsAndQuotes';
import HorizontalGallery from '../components/HorizontalGallery';
import PlacesCarousel from '../components/PlacesCarousel';
import TravelTips from '../components/TravelTips';
import PageTransition from '../components/PageTransition';

const Home = () => {
    return (
        <PageTransition>
            <Hero />
            <ExploreBanner />
            <Services />
            <StatsAndQuotes />
            <HorizontalGallery />
            <PlacesCarousel />
            <AdventureBanner />
            <TravelTips />
        </PageTransition>
    );
};

export default Home;
