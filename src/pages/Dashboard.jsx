import Overview from "../compoents/Overview";
import Sidebar from "../compoents/Sidebar";

const Dashboard = () => {
  return <div className="flex">
    {/*SIDEBAR COMPONENT*/}
    <Sidebar />

    {/*OVERVIEW COMPONENT*/}
    <Overview />
  </div>;
};

export default Dashboard;
