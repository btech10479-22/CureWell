import { useNavigate } from "react-router-dom";
const Header = () => {
  const navigate = useNavigate();
  return (
    <>
      {/* Hero Section */}
      <div
        className="container-fluid p-5"
        style={{
          background: "linear-gradient(to right, #e3f2fd, #ffffff)"
        }}
      >
        <div className="container text-center">

          <h1 className="display-4 fw-bold text-primary">
            Welcome to CureWell 🏥
          </h1>
          <br></br>

          <p className="lead mt-3">
            Your trusted platform for managing doctors, scheduling surgeries, 
            and ensuring efficient healthcare services.
          </p>
          <br></br>

          <div className="mt-4">
            <button className="btn btn-primary btn-lg me-3"
            onClick={() => navigate("/view-doctors")}
            >
              Get Started
            </button>

            <button className="btn btn-outline-primary btn-lg"
            onClick={() => navigate("/about")}>
              Learn More
            </button>
          </div>

        </div>
        <br></br>
      </div>
      <br></br>

      {/* Features Section */}
      <div className="container mt-5">
        <div className="row text-center">

          <div className="col-md-4">
            <div className="card shadow-sm p-3">
              <h4 className="text-primary">👨‍⚕️ Doctor Management</h4>
              <p>
                Easily add, update, and manage doctor profiles.
              </p>
              <br></br>
            </div>
            <br></br>
          </div>

          <div className="col-md-4">
            <div className="card shadow-sm p-3">
              <h4 className="text-primary">🗓 Surgery Scheduling</h4>
              <p>
                Schedule surgeries efficiently with validation.
              </p>
              <br></br>
            </div>
            <br></br>
          </div>

          <div className="col-md-4">
            <div className="card shadow-sm p-3">
              <h4 className="text-primary">📊 Real-Time Tracking</h4>
              <p>
                Monitor hospital workflow in real time.
              </p>
              <br></br>
            </div>
            <br></br>
          </div>
<br></br>
        </div>
      </div>
<br></br>
      {/* Footer */}
      <div className="text-center mt-5 p-3 bg-light">
        <p className="mb-0">
          © 2026 CureWell | Designed for Smart Healthcare Management
        </p>
      </div>
    </>
  );
};

export default Header;