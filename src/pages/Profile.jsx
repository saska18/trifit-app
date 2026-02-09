import "../styles/profile.css";
import Footer from "../components/Footer";
import { useAuth } from "../context/AuthContext";

function Profile() {
  const { user, logout } = useAuth();

  if (!user) {
    return <h2 style={{ padding: "40px" }}>You are not logged in.</h2>;
  }

  return (
    <>
      <div className="profile-page">
        {/* 👋 DOBRODOŠLICA */}
        <h1 className="welcome-title">Welcome, {user.email} 👋</h1>
        <p className="welcome-sub">Here you can manage your profile and orders</p>

        <div className="profile-container">
          {/* LEVA STRANA – USER INFO */}
          <div className="profile-card">
            <h2>Account Details</h2>

            <div className="profile-info-row">
              <span>Full Name:</span>
              <strong>{user.name}</strong>
            </div>

            <div className="profile-info-row">
              <span>Email:</span>
              <strong>{user.email}</strong>
            </div>

            <div className="profile-info-row">
              <span>Member Since:</span>
              <strong>January 2026</strong>
            </div>

            <div className="profile-info-row">
              <span>Loyalty Points:</span>
              <strong>120 pts</strong>
            </div>

            <button className="logout-btn" onClick={logout}>Log out</button>
          </div>

          {/* DESNA STRANA – ORDERS */}
          <div className="profile-card">
            <h2>Recent Orders</h2>

            <div className="order-item">
              <div>
                <p className="order-id">Order #1024</p>
                <p className="order-date">Placed on Jan 12, 2026</p>
              </div>
              <span className="order-status delivered">Delivered</span>
            </div>

            <div className="order-item">
              <div>
                <p className="order-id">Order #1021</p>
                <p className="order-date">Placed on Jan 5, 2026</p>
              </div>
              <span className="order-status shipping">Shipping</span>
            </div>

            <div className="order-item">
              <div>
                <p className="order-id">Order #1018</p>
                <p className="order-date">Placed on Dec 28, 2025</p>
              </div>
              <span className="order-status cancelled">Cancelled</span>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}

export default Profile;
