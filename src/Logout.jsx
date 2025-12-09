import { useDispatch } from "react-redux";
import { logoutUser } from "./store"; // adjust path
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

const Logout = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    Swal.fire({
      title: "Are you sure?",
      text: "Do you really want to logout?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, Logout",
      cancelButtonText: "Cancel",
    }).then((result) => {
      if (result.isConfirmed) {
        dispatch(logoutUser());
        navigate("/login");

        Swal.fire({
          icon: "success",
          title: "Logged out",
          text: "You have been logged out successfully",
          timer: 1500,
          showConfirmButton: false,
        });
      }
    });
  };

  return (
    <button
      onClick={handleLogout}
      className="nav-link"
      style={{
        background: "none",
        border: "none",
        cursor: "pointer",
        color: "white",
        fontSize: "16px",
      }}
    >
      Logout
    </button>
  );
};

export default Logout;
