import { BrowserRouter, Routes, Route, Navigate } from "react-router";
import Login from "./views/Login";
import BaseLayout from "./views/BaseLayout";
import Dashboard from "./views/Dashboard";
import Categories from "./views/Categories";
import AddProduct from "./views/AddProduct";
import EditProduct from "./views/EditProduct";
import UploadImage from "./views/UploadImage";
import AddStaff from "./views/AddStaff";

function AdminRoute({ children }) {
  const user = JSON.parse(localStorage.getItem("user") || "null");

  if (user?.role !== "Admin") {
    return <Navigate to="/dashboard" />;
  }

  return children;
}

function App() {
  return (
    <>
      <div className="min-h-screen bg-[#FBF8F2]">
        <BrowserRouter>
          <Routes>
            <Route
              path="/"
              element={<Navigate to="/login" />}
            />

            <Route path="/login" element={<Login />} />

            <Route element={<BaseLayout />}>
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/categories" element={<Categories />} />
              <Route path="/products/add" element={<AddProduct />} />
              <Route path="/products/edit/:id" element={<EditProduct />} />
              <Route path="/products/upload/:id" element={<UploadImage />} />

              <Route
                path="/add-staff"
                element={
                  <AdminRoute>
                    <AddStaff />
                  </AdminRoute>
                }
              />
            </Route>
          </Routes>
        </BrowserRouter>
      </div>
    </>
  );
}

export default App;