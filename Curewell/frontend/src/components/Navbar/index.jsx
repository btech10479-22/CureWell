import { Link, useNavigate } from "react-router-dom";
const Navbar = () => {
    const navigate = useNavigate();
    return (
        <nav class="navbar navbar-expand-lg navbar navbar-light"
            style={{ backgroundColor: "#128fe8" }}
        >
            <Link class="navbar-brand" to="/"
            style={{color:"white"}}>CureWell</Link>
            <button class="navbar-toggler"
                type="button"
                data-toggle="collapse"
                data-target="#navbarSupportedContent"
                aria-controls="navbarSupportedContent"
                aria-expanded="false"
                aria-label="Toggle navigation">
                <span class="navbar-toggler-icon"></span>
            </button>

            <div class="collapse navbar-collapse" id="navbarSupportedContent">
                <ul class="navbar-nav mr-auto">
                    <li class="nav-item active">
                        <Link class="nav-link" to="/view-doctors">View Doctors</Link>
                    </li>
                    <li class="nav-item active">
                        <Link class="nav-link" to="/add">Add Doctor</Link>
                    </li>
                    <li class="nav-item active">
                        <Link class="nav-link" to="/spec">Specializations</Link>
                    </li>
                    <li class="nav-item active">
                        <Link class="nav-link" to="/surgery">Today's Surgery</Link>
                    </li>
                    <li class="nav-item active">
                        <Link class="nav-link" to="/add-surgery">Add Surgery</Link>
                    </li>
                </ul>
                {/* <form class="form-inline my-2 my-lg-0">
      <input class="form-control mr-sm-2" type="search" placeholder="Search" aria-label="Search" />
      <button class="btn btn-outline-success my-2 my-sm-0" type="submit">Search</button>
    </form> */}


            </div>
        </nav>
    );
};

export default Navbar;