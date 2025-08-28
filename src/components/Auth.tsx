import { useState } from 'react';
import { useToast} from "../../context/ToastContext.tsx";
import Navbar from "./Navbar.tsx";
import { registerUser, loginUser, verifyOtp } from "../../api/api.ts";
import {useNavigate} from "react-router-dom";
import { LoginRequestModel } from "../../models/LoginRequestModel.ts";
import { SignupRequestModel } from "../../models/SignupRequestModel.ts";
import { LoginResponseModel } from "../../models/LoginResponseModel.ts";
import OTPPopUp from './OTPPopUp.tsx';
import { storage } from '../utils/storage.ts';

const Auth = () => {
  const [tab, setTab] = useState<'login' | 'signup'>('signup');
  const [signupData, setSignupData] = useState<SignupRequestModel>(new SignupRequestModel({ name: '', email: '', password: '' }));
  const [loginData, setLoginData] = useState<LoginRequestModel>(new LoginRequestModel({ email: '', password: '' }));
  const [isLoading, setIsLoading] = useState(false);
  const [otp, setOtp] = useState('');
  const [showOtp, setShowOtp] = useState(false);

  const showToast = useToast();
  const navigate = useNavigate();

  const getErrorMessage = (error: any): string => {
    if (error?.response?.data?.message) return String(error.response.data.message);
    if (error?.response?.data?.error) return String(error.response.data.error);
    if (error?.response?.data) {
      try { 
        return JSON.stringify(error.response.data); 
      } catch {
        
      }
    }
    if (error?.message) return String(error.message);
    return 'An unexpected error occurred. Please try again.';
  };

  const getOtpVerifiedKey = (email: string) => `otp_verified:${email.toLowerCase()}`;
  const markEmailVerified = (email: string) => storage.set(getOtpVerifiedKey(email), 'true');
  const isEmailVerified = (email: string) => storage.get<string>(getOtpVerifiedKey(email)) === 'true';

  const handleSignup = async () => {
    const signupModel = new SignupRequestModel(signupData);
    const { name, email, password } = signupModel;
    if (!name || !email || !password) {
      showToast('Please fill in all signup fields.', 'error');
      return;
    }
    if (password.length < 6) {
      showToast('Password must be at least 6 characters long.', 'error');
      return;
    }

    setIsLoading(true);
    try {
      const response = await registerUser(signupModel);
      showToast('Registration successful! Please verify the OTP to complete registration.', 'success');

      if (response.data?.access_token) storage.set('access_token', response.data.access_token);
      if (response.data?.refresh_token) storage.set('refresh_token', response.data.refresh_token);
      if (response.data?.token) storage.set('access_token', response.data.token);

      setShowOtp(true);
    } catch (error: any) {
      showToast(getErrorMessage(error), 'error');
      console.error('Register error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleVerifyOtp = async () => {
    const email = (signupData.email || '').trim();
    const cleanOtp = otp.replace(/\D/g, '');
    if (!email) {
      showToast('Missing email for OTP verification. Please sign up again.', 'error');
      return;
    }
    if (cleanOtp.length !== 6) {
      showToast('Please enter a valid 6-digit OTP.', 'error');
      return;
    }

    setIsLoading(true);
    try {
      const res = await verifyOtp(email, cleanOtp);
      const data = res?.data ?? {};
      const success = Boolean(
        data.isVerified === true ||
        data.verified === true ||
        data.success === true ||
        (typeof data.message === 'string' && /verified/i.test(data.message))
      );

      if (success) {
        markEmailVerified(email);
        showToast(data.message || 'OTP verified successfully', 'success');
        setOtp('');
        setShowOtp(false);
        setTab('login');
      } else {
        const serverMsg = data.message || data.error || 'OTP verification failed. Please try again.';
        showToast(String(serverMsg), 'error');
      }
    } catch (error: any) {
      console.error('OTP verify error:', error);
      showToast(getErrorMessage(error), 'error');
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogin = async () => {
    const { email, password } = loginData;
    if (!email || !password) {
      showToast('Please enter both email and password.', 'error');
      return;
    }
    if (!isEmailVerified(email)) {
      showToast('Please verify the OTP sent to your email before logging in.', 'error');
      setTab('signup');
      setShowOtp(true);
      return;
    }

    setIsLoading(true);
    try {
      const apiResponse = await loginUser(loginData);
      const responseModel = new LoginResponseModel(apiResponse.data);
      showToast('Login successful. Welcome back!', 'success');
      if (responseModel.access_token) storage.set('access_token', responseModel.access_token);
      if (responseModel.refresh_token) storage.set('refresh_token', responseModel.refresh_token);
      setLoginData(new LoginRequestModel({ email: '', password: '' }));
      navigate('/');
    } catch (error: any) {
      showToast(getErrorMessage(error), 'error');
      console.error('Login error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-black">
      <Navbar />
      <div className="bg-neutral-900 p-8 rounded-xl shadow-lg w-full max-w-md">
        <div className="flex mb-6">
          <button
            className={`flex-1 py-2 rounded-l-xl ${tab === 'signup' ? 'pink-background text-white' : 'bg-neutral-800 text-gray-400'}`}
            onClick={() => setTab('signup')}
          >
            Sign Up
          </button>
          <button
            className={`flex-1 py-2 rounded-r-lg ${tab === 'login' ? 'pink-background text-white' : 'bg-neutral-800 text-gray-400'}`}
            onClick={() => setTab('login')}
          >
            Log In
          </button>
        </div>

        {tab === 'signup' ? (
          <form className="flex flex-col space-y-4">
            <input
              type="text"
              placeholder="Name"
              className="p-2 rounded-lg bg-neutral-800 text-white"
              value={signupData.name}
              onChange={e => setSignupData({ ...signupData, name: e.target.value })}
              disabled={isLoading}
            />
            <input
              type="email"
              placeholder="Email"
              className="p-2 rounded-lg bg-neutral-800 text-white"
              value={signupData.email}
              onChange={e => setSignupData({ ...signupData, email: e.target.value })}
              disabled={isLoading}
            />
            <input
              type="password"
              placeholder="Password (min 6 characters)"
              className="p-2 rounded-lg bg-neutral-800 text-white"
              value={signupData.password}
              onChange={e => setSignupData({ ...signupData, password: e.target.value })}
              disabled={isLoading}
            />
            <button
              type="button"
              className={`pink-background text-white py-2 rounded-xl ${isLoading ? 'opacity-50 cursor-not-allowed' : ''}`}
              onClick={handleSignup}
              disabled={isLoading}
            >
              {isLoading ? 'Signing Up...' : 'Sign Up'}
            </button>
          </form>
        ) : (
          <form className="flex flex-col space-y-4">
            <input
              type="email"
              placeholder="Email"
              className="p-2 rounded-lg bg-neutral-800 text-white"
              value={loginData.email}
              onChange={e => setLoginData({ ...loginData, email: e.target.value })}
              disabled={isLoading}
            />
            <input
              type="password"
              placeholder="Password"
              className="p-2 rounded-lg bg-neutral-800 text-white"
              value={loginData.password}
              onChange={e => setLoginData({ ...loginData, password: e.target.value })}
              disabled={isLoading}
            />
            <button
              type="button"
              className={`pink-background text-white py-2 rounded-xl ${isLoading ? 'opacity-50 cursor-not-allowed' : ''}`}
              onClick={handleLogin}
              disabled={isLoading}
            >
              {isLoading ? 'Logging In...' : 'Log In'}
            </button>
          </form>
        )}
      </div>

      <OTPPopUp
        isOpen={showOtp}
        otp={otp}
        email={signupData.email}
        onChange={setOtp}
        onVerify={handleVerifyOtp}
        onClose={() => setShowOtp(false)}
        isLoading={isLoading}
      />
    </div>
  );
};

export default Auth;