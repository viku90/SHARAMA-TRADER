import { nanoid } from 'nanoid';
import React from 'react';
import { useForm } from "react-hook-form";
import { Link, useNavigate } from 'react-router-dom';
import { asyncloginuser } from '../store/actions/userAction';
import { useDispatch } from 'react-redux';

const Login = () => {
  const { register, reset, handleSubmit } = useForm();

  const navigate =useNavigate();

   const dispatch = useDispatch();
  const LoginHandler = (user) => {
    dispatch(asyncloginuser(user))
    reset();
    navigate("/products")
  };

  return (
    <div className="w-full h-screen bg-zinc-900 flex items-center justify-center">
      
      <form
        onSubmit={handleSubmit(LoginHandler)}
        className="w-[90%] md:w-[400px] bg-zinc-800 p-8 rounded-2xl shadow-xl flex flex-col gap-5"
      >
        
        <h1 className="text-3xl font-bold text-white text-center">
          Login
        </h1>

        <input
          {...register("email")}
          type="email"
          placeholder="example@gmail.com"
          className="w-full px-4 py-3 rounded-lg bg-zinc-700 text-white outline-none border border-zinc-600 focus:border-blue-500"
        />

        <input
          {...register("password")}
          type="password"
          placeholder="********"
          className="w-full px-4 py-3 rounded-lg bg-zinc-700 text-white outline-none border border-zinc-600 focus:border-blue-500"
        />

        <button
          className="w-full py-3 rounded-lg bg-blue-600 hover:bg-blue-700 transition-all duration-300 text-white font-semibold"
        >
          Login
        </button>

        <p className="text-zinc-400 text-center text-sm">
          Don't have an account?{" "}
          <Link
            to="/register"
            className="text-blue-500 hover:underline"
          >
            Register
          </Link>
        </p>

      </form>
    </div>
  );
};

export default Login;