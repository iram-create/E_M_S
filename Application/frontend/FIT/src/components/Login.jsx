import React, { useState, useContext } from "react";
import axios from "axios";
import { AuthContext } from "../context/AuthContext";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { loginUser } = useContext(AuthContext);

  const handleLogin = (e) => {
    e.preventDefault();
    axios
      .post("http://localhost:5000/api/auth/login", { email, password })
      .then((res) => {
        loginUser(res.data.token, res.data.user);
      })
      .catch((err) => alert(err.response?.data?.error || "Login Failed"));
  };

  return (
    <div className='min-h-screen flex items-center justify-center bg-[#0b192c] p-4'>
      <div className='bg-white p-8 rounded-3xl shadow-2xl w-full max-w-md border border-slate-100'>
        <div className='text-center mb-8'>
          <div className='inline-block bg-blue-600 text-white font-black text-2xl px-4 py-2 rounded-2xl mb-3 shadow-md'>
            EMS
          </div>
          <h2 className='text-xl font-bold text-slate-800'>
            Welcome Workspace Login
          </h2>
          <p className='text-xs text-slate-400 mt-1'>
            Enter your operational credentials to access dashboard
          </p>
        </div>
        <form onSubmit={handleLogin} className='space-y-4 text-xs'>
          <div>
            <label className='block text-slate-500 font-medium mb-1.5'>
              Official Email Address
            </label>
            <input
              type='email'
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder='admin@company.com'
              className='w-full p-3 border border-slate-200 rounded-xl outline-none focus:border-blue-500 text-sm transition'
            />
          </div>
          <div>
            <label className='block text-slate-500 font-medium mb-1.5'>
              Security Password
            </label>
            <input
              type='password'
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder='••••••••'
              className='w-full p-3 border border-slate-200 rounded-xl outline-none focus:border-blue-500 text-sm transition'
            />
          </div>
          <button
            type='submit'
            className='w-full py-3.5 bg-blue-600 text-white font-bold rounded-xl text-sm hover:bg-blue-700 transition shadow-lg shadow-blue-600/20'
          >
            Authenticate Workspace
          </button>
        </form>
      </div>
    </div>
  );
}
