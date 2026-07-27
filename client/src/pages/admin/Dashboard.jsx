import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  FaCar, FaUsers, FaCalendarCheck, FaRupeeSign,
  FaCheckCircle, FaClock, FaStar
} from "react-icons/fa";
import AdminAPI from "../../services/adminApi";
import "./admin.css";

function Dashboard() {
  const [loading,setLoading]=useState(true);
  const [stats,setStats]=useState({
    totalCars:0,totalBookings:0,totalUsers:0,
    availableCars:0,completedBookings:0,pendingBookings:0,
    featuredCars:0,totalRevenue:0
  });

  useEffect(()=>{
    const load=async()=>{
      try{
        const res=await AdminAPI.get("/dashboard");
        if(res.data.success){
          setStats({...stats,...res.data.stats});
        }
      }catch(e){
        console.error(e);
      }finally{
        setLoading(false);
      }
    };
    load();
  },[]);

  if(loading){
    return <div className="admin-page"><h2>Loading Dashboard...</h2></div>;
  }

  const cards=[
    {title:"Total Cars",value:stats.totalCars,icon:<FaCar/>,cls:"blue"},
    {title:"Bookings",value:stats.totalBookings,icon:<FaCalendarCheck/>,cls:"green"},
    {title:"Users",value:stats.totalUsers,icon:<FaUsers/>,cls:"orange"},
    {title:"Revenue",value:`₹${Number(stats.totalRevenue).toLocaleString()}`,icon:<FaRupeeSign/>,cls:"purple"},
  ];

  return (
    <div className="admin-page">
      <div className="dashboard-banner">
        <div>
          <h1>Welcome back, Admin 👋</h1>
          <p>Manage your DriveEase platform from one place.</p>
        </div>
        <div className="banner-date">
          <h3>{new Date().toLocaleDateString()}</h3>
        </div>
      </div>

      <div className="dashboard-cards">
        {cards.map(card=>(
          <div className={`dashboard-card ${card.cls}`} key={card.title}>
            <div className="card-icon">{card.icon}</div>
            <div>
              <h2>{card.value}</h2>
              <p>{card.title}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="dashboard-grid">
        <div className="dashboard-panel">
          <h2>Fleet Overview</h2>
          <div className="overview-item"><span><FaCheckCircle/> Available Cars</span><strong>{stats.availableCars}</strong></div>
          <div className="overview-item"><span><FaClock/> Pending Bookings</span><strong>{stats.pendingBookings}</strong></div>
          <div className="overview-item"><span><FaCalendarCheck/> Completed</span><strong>{stats.completedBookings}</strong></div>
          <div className="overview-item"><span><FaStar/> Featured Cars</span><strong>{stats.featuredCars}</strong></div>
        </div>

        <div className="dashboard-panel">
          <h2>Quick Actions</h2>
          <div className="quick-grid">
            <Link to="/admin/cars">Manage Cars</Link>
            <Link to="/admin/bookings">Bookings</Link>
            <Link to="/admin/users">Users</Link>
            <Link to="/admin/licenses">Licenses</Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
