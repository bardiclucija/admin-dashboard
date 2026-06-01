import AvailabilityChart from "../../components/HomeComponents/AvailabilityChart";
import HiringTrendsChart from "../../components/HomeComponents/HiringTrendsChart";
import UpcomingInterviews from "../../components/HomeComponents/UpcomingInterviews";
import "./home.css";

export default function Home() {
  return (
    <div className="home-page">

      <div className="home-top">
        <div className="home-left">
          <AvailabilityChart />
        </div>

        <div className="home-right">
          <h3>Today</h3>
          <div className="absent small-card">
            <h3>Absent</h3>
            <p>5</p>
          </div>

          <div className="late small-card">
            <h3>Arrived Late</h3>
            <p>1</p>
          </div>

          <div className="holiday small-card">
            <h3>On Holiday</h3>
            <p>3</p>
          </div>
        </div>
      </div>

      <div className="home-mid">
        <HiringTrendsChart />
      </div>

      <div className="home-bottom">
        <UpcomingInterviews />
      </div>

    </div>
  );
}