import { Navigate, Outlet } from "react-router";
import Toastify from "toastify-js";
import Navbar from "../components/Navbar";

export default function BaseLayout() {
    if (!localStorage.getItem("token")) {
        Toastify({
            text: "Please login first to access this page.",
            duration: 3500,
            close: true,
            gravity: "bottom",
            position: "right",
            stopOnFocus: true,
            style: {
                background: "#1A1A1A",
                color: "#FBF8F2",
                borderLeft: "4px solid #D9534F",
                borderRadius: "0px",
                boxShadow: "0 10px 30px rgba(0, 0, 0, 0.25)",
                padding: "14px 18px",
                fontSize: "13px",
                fontWeight: "500"
            }
        }).showToast();

        return <Navigate to="/login" />;
    }

    return (
        <>
            <Navbar />
            <Outlet />
        </>
    );
}