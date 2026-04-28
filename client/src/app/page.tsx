import Banner from "../components/Banner";
import Reviews from "../components/Reviews";
import Cards from "../components/Cards";
import SmartHRSection from "../components/SmartHRSection";
import Setup from "../components/Setup";
import CustomerReviews from "../components/CustomerReviews";
export default function HomePage() {
  return (
    <main>
      <Reviews />
      <Cards />
      <SmartHRSection />
      <Setup />
      <CustomerReviews />
    </main>
  );
}