import {
  FaCar,
  FaUserPlus,
  FaCalendarCheck,
  FaTools,
  FaCheckCircle,
} from "react-icons/fa";

import "./adminComponents.css";

function ActivityFeed({ activities = [] }) {
  const defaultActivities = [
    {
      icon: <FaCalendarCheck />,
      title: "New booking received",
      description: "Toyota Fortuner booked by Rahul Sharma",
      time: "5 mins ago",
      color: "blue",
    },
    {
      icon: <FaUserPlus />,
      title: "New customer registered",
      description: "Ankit Kumar joined DriveEase",
      time: "18 mins ago",
      color: "green",
    },
    {
      icon: <FaCar />,
      title: "New car added",
      description: "BMW X5 added to fleet",
      time: "1 hour ago",
      color: "purple",
    },
    {
      icon: <FaTools />,
      title: "Maintenance scheduled",
      description: "Mahindra Thar marked for maintenance",
      time: "2 hours ago",
      color: "orange",
    },
    {
      icon: <FaCheckCircle />,
      title: "Booking completed",
      description: "Hyundai Creta returned successfully",
      time: "Today",
      color: "green",
    },
  ];

  const data =
    activities.length > 0
      ? activities
      : defaultActivities;

  return (
    <div className="activity-card">

      <div className="activity-header">
        <h2>Recent Activity</h2>

        <p>Latest platform events</p>
      </div>

      <div className="activity-list">

        {data.map((item, index) => (
          <div
            className="activity-item"
            key={index}
          >
            <div
              className={`activity-icon ${item.color}`}
            >
              {item.icon}
            </div>

            <div className="activity-content">

              <h4>{item.title}</h4>

              <p>{item.description}</p>

              <span>{item.time}</span>

            </div>

          </div>
        ))}

      </div>

    </div>
  );
}

export default ActivityFeed;