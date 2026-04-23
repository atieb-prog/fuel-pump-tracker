import { useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import RoutePath from "@routes/routes";
import { toast } from "react-toastify";
import "./loginPage.css";

const loginSchema = Yup.object({
  email: Yup.string()
    .email("Enter a valid email address")
    .required("Email is required"),
  password: Yup.string()
    .min(6, "Password must be at least 6 characters")
    .required("Password is required"),
});

function LoginPage() {
  const navigate = useNavigate();
  const theme = useSelector((state) => state.ui.theme);
  const [showPassword, setShowPassword] = useState(false);

  const formik = useFormik({
    initialValues: {
      email: "",
      password: "",
    },
    validationSchema: loginSchema,
    onSubmit: async (values, { setSubmitting }) => {
      await new Promise((r) => setTimeout(r, 500));
      setSubmitting(false);
      toast.success("Login successful!");
      navigate(RoutePath.DASHBOARD);
    },
  });

  return (
    <div
      className={`login-page min-vh-100 d-flex align-items-center justify-content-center px-3 login-page-bg ${
        theme === "dark" ? "dark" : "light"
      }`}
    >
      <div className="w-100 login-page-shell">
        {/* Logo */}
        <div className="text-center mb-4">
          <img
            src="http://devdigital.exdnow.com/pak-fuel-sync/images/logo.png"
            alt="exd"
            className="img-fluid mb-3 login-logo"
          />

          <h4 className="login-text fw-bold mb-1">PAK FUEL SYNC</h4>
          <p className="login-muted small mb-0">
            Smart Fuel Management Platform
          </p>
        </div>

        {/* Login Card */}
        <div
          className="p-4 rounded-4 shadow-lg login-card"
        >
          <div className="text-center mb-4">
            <h5 className="login-text fw-semibold mb-1">Welcome Back</h5>
            <p className="login-muted small mb-0">
              Enter your credentials to access the dashboard
            </p>
          </div>

          <form onSubmit={formik.handleSubmit} noValidate>
            {/* Email */}
            <div className="mb-3">
              <label className="form-label login-text">Email Address</label>

              <div className="input-group">
                <span
                  className="input-group-text border-0 login-muted login-field-bg"
                >
                  <i className="bi bi-envelope"></i>
                </span>

                <input
                  type="email"
                  name="email"
                  className="form-control border-0 login-text login-field-bg"
                  placeholder="abc@example.com"
                  value={formik.values.email}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                />
              </div>

              {formik.touched.email && formik.errors.email && (
                <div className="text-danger small mt-1">
                  {formik.errors.email}
                </div>
              )}
            </div>

            {/* Password */}
            <div className="mb-3">
              <label className="form-label login-text">Password</label>

              <div className="input-group">
                <span
                  className="input-group-text border-0 login-muted login-field-bg"
                >
                  <i className="bi bi-lock"></i>
                </span>

                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  className="form-control border-0 login-text login-field-bg"
                  placeholder="••••••••"
                  value={formik.values.password}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                />

                <button
                  type="button"
                  className="btn border-0 login-muted login-field-bg"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  <i
                    className={`bi ${showPassword ? "bi-eye-slash" : "bi-eye"}`}
                  ></i>
                </button>
              </div>

              {formik.touched.password && formik.errors.password && (
                <div className="text-danger small mt-1">
                  {formik.errors.password}
                </div>
              )}
            </div>

            {/* Button */}
            <button
              type="submit"
              className="btn btn-primary w-100 mt-3 fw-semibold login-submit-btn"
              disabled={formik.isSubmitting}
            >
              {formik.isSubmitting ? "Signing In..." : "Sign In"}
            </button>
          </form>
        </div>

        {/* Footer */}
        <p className="text-center login-muted small mt-3 mb-0">
          © 2026 Pak Fuel Sync. All rights reserved. Powered by{" "}
          <a
            href="https://www.exdnow.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary fw-semibold link-underline link-underline-opacity-0 link-underline-opacity-75-hover link-offset-2"
          >
            Exdnow
          </a>
        </p>
      </div>
    </div>
  );
}

export default LoginPage;
