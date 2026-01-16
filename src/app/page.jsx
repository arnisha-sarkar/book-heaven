import BestSelling from "@/components/BestSelling";
import Banner from "@/components/Home/Banner";
import MemberShip from "@/components/MemberShip";
import NewArrivals from "@/components/NewArrivals";
import ReadersChoice from "@/components/ReadersChoise";
import ReadingProgress from "@/components/ReadingProgress";
import UpcomingReleases from "@/components/UpcomingReleases";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center">
      <section>
        <Banner />
        <NewArrivals />
        <BestSelling />
        <ReadersChoice />
        <MemberShip />
        <UpcomingReleases />
        <ReadingProgress />
      </section>
    </div>
  );
}
