import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { useLoginUserMutation,  useSignupUserMutation } from "../../RTK/service/AuthService";
import { useDispatch } from "react-redux";
import "../../css/ComponentCSS/AuthModal.css";
import { login } from "../../RTK/redux/slice/AuthSlice";

const AuthModal = ({ onClose }) => {
  const [isLogin, setIsLogin] = useState(true);
  const { register, handleSubmit, formState: { errors } } = useForm();

  const [loginApi] = useLoginUserMutation();
  const [signupApi] = useSignupUserMutation();
  const dispatch = useDispatch();

  const onSubmit = async (data) => {
    try {
      if (isLogin) {
        const res = await loginApi({ email: data.email, password: data.password }).unwrap();

        console.log(res,"respone")
        dispatch(login({ user: res.user, token: res.token,  }));
      } else {
        if (data.password !== data.confirmPassword) {
          alert("Passwords do not match");
          return;
        }
        const res = await signupApi({ name: data.fullName, email: data.email, password: data.password }).unwrap();
        dispatch(login({ user: res.user, token: res.token,cartCount :res.cartCount  }));
      }
      onClose();
    } catch (err) {
      console.error("Auth failed:", err);
      alert(err);
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-box">
        <button className="modal-close" onClick={onClose}>✖</button>

        <h2 className="modal-title">{isLogin ? "Welcome Back" : "Create Account"}</h2>

        <form className="auth-form" onSubmit={handleSubmit(onSubmit)}>
          {!isLogin && (
            <input
              {...register("fullName", { required: true })}
              type="text"
              placeholder="Full Name"
              className="auth-input"
            />
          )}
          <input
            {...register("email", { required: true })}
            type="email"
            placeholder="Email"
            className="auth-input"
          />
          <input
            {...register("password", { required: true })}
            type="password"
            placeholder="Password"
            className="auth-input"
          />
          {!isLogin && (
            <input
              {...register("confirmPassword", { required: true })}
              type="password"
              placeholder="Confirm Password"
              className="auth-input"
            />
          )}
          <button type="submit" className="auth-submit">
            {isLogin ? "Log In" : "Sign Up"}
          </button>
        </form>

        <p className="switch-text">
          {isLogin ? (
            <>
              Don’t have an account?{" "}
              <span className="switch-link" onClick={() => setIsLogin(false)}>
                Sign Up
              </span>
            </>
          ) : (
            <>
              Already have an account?{" "}
              <span className="switch-link" onClick={() => setIsLogin(true)}>
                Log In
              </span>
            </>
          )}
        </p>
      </div>
    </div>
  );
};

export default AuthModal;
