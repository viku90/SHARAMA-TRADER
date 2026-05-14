import { nanoid } from 'nanoid';
import React from 'react';
import { useForm } from "react-hook-form";
import { useDispatch } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { asyncregisteruser } from '../store/actions/userAction';

const Register = () => {
  const { register, reset, handleSubmit } = useForm();
  const dispatch = useDispatch();
   const navigate = useNavigate();

  const registerhandler = (user) => {
    user.id = nanoid();
    user.isAdmin = false;
    console.log(user);
  dispatch(asyncregisteruser(user));
  navigate("/login")
    reset();
  };

  return (
    <div className="w-full h-screen bg-zinc-900 flex items-center justify-center">
      
      <form
        onSubmit={handleSubmit(registerhandler)}
        className="w-[90%] md:w-[400px] bg-zinc-800 p-8 rounded-2xl shadow-xl flex flex-col gap-5"
      >
        
        <h1 className="text-3xl font-bold text-white text-center">
          Register
        </h1>

        <input
          {...register("username")}
          type="text"
          placeholder="Username"
          className="w-full px-4 py-3 rounded-lg bg-zinc-700 text-white outline-none border border-zinc-600 focus:border-blue-500"
        />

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
          Register
        </button>

        <p className="text-zinc-400 text-center text-sm">
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-blue-500 hover:underline"
          >
            Login
          </Link>
        </p>

      </form>
    </div>
  );
};

export default Register;