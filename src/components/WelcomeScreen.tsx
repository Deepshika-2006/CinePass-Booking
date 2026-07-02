import React, { useState } from 'react';
import { loginUser, signUpUser, addSystemLog } from '../lib/firebaseService';
import { UserProfile } from '../types';

interface WelcomeScreenProps {
  onAuthSuccess: (user: UserProfile) => void;
}

export default function WelcomeScreen({ onAuthSuccess }: WelcomeScreenProps) {
  const [isLogin, setIsLogin] = useState(true);
  
  // Fields
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    if (!email || !password) {
      setError('Please fill in all required fields.');
      setIsLoading(false);
      return;
    }

    try {
      if (isLogin) {
        const user = await loginUser(email, password);
        onAuthSuccess(user);
      } else {
        if (!fullName || !mobileNumber) {
          setError('Please fill in your full name and mobile number.');
          setIsLoading(false);
          return;
        }
        const user = await signUpUser(email, password, fullName, mobileNumber);
        onAuthSuccess(user);
      }
    } catch (err: any) {
      setError(err.message || 'Authentication failed. Please check your credentials.');
      addSystemLog('error', `Auth failed for ${email}: ${err.message}`);
    } finally {
      setIsLoading(false);
    }
  };

  const fillDemoCreds = (type: 'guest' | 'user') => {
    if (type === 'guest') {
      setEmail('enthusiast@cinema.com');
      setPassword('password123');
      setFullName('Cinema Enthusiast');
      setMobileNumber('+1 (555) 000-0000');
    } else {
      setEmail('deepshikagarlapati@gmail.com');
      setPassword('password123');
      setFullName('Deepshika Garlapati');
      setMobileNumber('9876543210');
    }
  };

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center p-5 overflow-x-hidden">
      {/* Immersive background decoration */}
      <div className="fixed top-[-10%] left-[-10%] w-[400px] h-[400px] bg-secondary/10 rounded-full blur-[120px] pointer-events-none animate-pulse"></div>
      <div className="fixed bottom-[-10%] right-[-10%] w-[350px] h-[350px] bg-error/10 rounded-full blur-[100px] pointer-events-none" style={{ animationDelay: '2s' }}></div>

      {/* Brand Header */}
      <header className="mb-8 text-center z-10">
        <h1 className="font-display font-extrabold text-4xl tracking-[0.2em] text-secondary mb-2 drop-shadow-[0_0_15px_rgba(225,29,72,0.5)]">
          CINEPASS
        </h1>
        <p className="font-sans text-xs text-on-surface-variant uppercase tracking-widest">
          {isLogin ? 'Your Cinematic Gateway' : 'Unlock a world of cinematic wonders.'}
        </p>
      </header>

      {/* Card container */}
      <div className="w-full max-w-md glass-panel rounded-2xl p-6 md:p-8 cinema-glow z-10">
        <div className="mb-6">
          <h2 className="font-display font-bold text-2xl text-on-surface mb-1">
            {isLogin ? 'Welcome Back' : 'Create Account'}
          </h2>
          <p className="text-sm text-on-surface-variant">
            {isLogin ? 'Sign in to continue your journey.' : 'Register to reserve prime seats instantly.'}
          </p>
        </div>

        {error && (
          <div className="mb-4 p-3 bg-error-container/30 border border-error/20 text-error text-xs rounded-lg flex items-center gap-2">
            <span className="material-symbols-outlined text-sm">error</span>
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {!isLogin && (
            <>
              {/* Full Name */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-on-surface-variant ml-1">Full Name</label>
                <div className="relative group input-focus-glow rounded-lg border border-outline-variant bg-surface-container-lowest transition-all">
                  <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant group-focus-within:text-secondary transition-colors">person</span>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full bg-transparent border-none py-3 pl-11 pr-4 focus:ring-0 text-sm text-on-surface placeholder:text-on-surface-variant/40"
                    placeholder="Enter your name"
                  />
                </div>
              </div>

              {/* Mobile Number */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-on-surface-variant ml-1">Mobile Number</label>
                <div className="relative group input-focus-glow rounded-lg border border-outline-variant bg-surface-container-lowest transition-all">
                  <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant group-focus-within:text-secondary transition-colors">call</span>
                  <input
                    type="tel"
                    required
                    value={mobileNumber}
                    onChange={(e) => setMobileNumber(e.target.value)}
                    className="w-full bg-transparent border-none py-3 pl-11 pr-4 focus:ring-0 text-sm text-on-surface placeholder:text-on-surface-variant/40"
                    placeholder="+1 (555) 000-0000"
                  />
                </div>
              </div>
            </>
          )}

          {/* Email or Mobile Number */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-on-surface-variant ml-1">Email Address</label>
            <div className="relative group input-focus-glow rounded-lg border border-outline-variant bg-surface-container-lowest transition-all">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant group-focus-within:text-secondary transition-colors">alternate_email</span>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-transparent border-none py-3 pl-11 pr-4 focus:ring-0 text-sm text-on-surface placeholder:text-on-surface-variant/40"
                placeholder="e.g. enthusiast@cinema.com"
              />
            </div>
          </div>

          {/* Password */}
          <div className="space-y-1.5">
            <div className="flex justify-between items-center ml-1">
              <label className="text-xs font-semibold text-on-surface-variant">Password</label>
              {isLogin && (
                <button
                  type="button"
                  onClick={() => alert("Password reset instructions simulated! Try logging in as demo user.")}
                  className="text-[11px] text-secondary hover:underline"
                >
                  Forgot Password?
                </button>
              )}
            </div>
            <div className="relative group input-focus-glow rounded-lg border border-outline-variant bg-surface-container-lowest transition-all">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant group-focus-within:text-secondary transition-colors">lock</span>
              <input
                type={showPassword ? 'text' : 'password'}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-transparent border-none py-3 pl-11 pr-12 focus:ring-0 text-sm text-on-surface placeholder:text-on-surface-variant/40"
                placeholder="••••••••"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant hover:text-on-surface transition-colors"
              >
                <span className="material-symbols-outlined text-lg">
                  {showPassword ? 'visibility_off' : 'visibility'}
                </span>
              </button>
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-secondary hover:bg-secondary-container text-on-primary font-display text-sm font-bold py-3.5 rounded-lg uppercase tracking-wider transition-all duration-150 active:scale-[0.98] cinema-glow mt-2 flex items-center justify-center gap-2 cursor-pointer"
          >
            {isLoading ? (
              <span className="w-5 h-5 border-2 border-on-primary border-t-transparent rounded-full animate-spin"></span>
            ) : isLogin ? (
              'Login'
            ) : (
              'Sign Up'
            )}
          </button>
        </form>

        {/* Guest credentials helpers */}
        <div className="mt-5 pt-4 border-t border-outline-variant/30 text-center">
          <p className="text-[11px] text-on-surface-variant mb-2">Want a quick preview? Autofill demo accounts:</p>
          <div className="flex justify-center gap-2">
            <button
              onClick={() => fillDemoCreds('guest')}
              className="text-[11px] bg-surface-container px-2.5 py-1.5 rounded text-secondary hover:bg-surface-container-high transition-colors"
            >
              Demo Guest
            </button>
            <button
              onClick={() => fillDemoCreds('user')}
              className="text-[11px] bg-surface-container px-2.5 py-1.5 rounded text-primary hover:bg-surface-container-high transition-colors"
            >
              Deepshika (User)
            </button>
          </div>
        </div>

        {/* Biometric login simulation */}
        {isLogin && (
          <div className="mt-6 flex flex-col items-center">
            <button
              onClick={() => {
                addSystemLog('info', 'Simulating biometric auth login.');
                fillDemoCreds('guest');
                alert('Biometric Login Simulated Successfully!');
              }}
              className="flex items-center gap-2 text-on-surface-variant hover:text-on-surface transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined text-2xl">fingerprint</span>
              <span className="text-xs font-semibold">Login with Fingerprint / Face ID</span>
            </button>
          </div>
        )}

        {/* Divider */}
        <div className="relative my-6 flex items-center">
          <div className="flex-grow border-t border-outline-variant/50"></div>
          <span className="flex-shrink mx-3 text-on-surface-variant text-[10px] uppercase tracking-widest font-semibold">
            Or login with
          </span>
          <div className="flex-grow border-t border-outline-variant/50"></div>
        </div>

        {/* Social buttons */}
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={() => {
              addSystemLog('info', 'Simulated Google sign in');
              onAuthSuccess({
                uid: 'g_user',
                email: 'google.guest@cinepass.com',
                fullName: 'Google Guest User',
                mobileNumber: '+1 (555) 999-9999'
              });
            }}
            className="flex items-center justify-center gap-2 py-2.5 px-3 glass-panel rounded-lg hover:bg-white/5 transition-colors border border-outline-variant/40 text-xs font-semibold cursor-pointer"
          >
            <img
              className="w-4 h-4"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuB097v-U2R4bbkja-6aNNIKJ_16aPRGNcm4Ahj7n8y6uY1vgWM2yp26p0LQPJ2hUG9KLsYj6mLHxOpUxoXRVgJ5Gojo5DL5mfl-uS0BXxUNdzIr7x4M3nQTPtPmQ0uJI-FiWEur207BAlxNZFzFL80p7ZihkdZ3b5ZSonrJcBH8TdFcp3gCyWjsWb0fDbDd7pvYDmj-1KYnOAIEsDu07PLI2A9NvtgGwSb8wCW4ztm5qepRFTNyokJZng"
              alt="Google"
            />
            <span>Google</span>
          </button>
          <button
            onClick={() => {
              addSystemLog('info', 'Simulated Apple sign in');
              onAuthSuccess({
                uid: 'a_user',
                email: 'apple.guest@cinepass.com',
                fullName: 'Apple Guest User',
                mobileNumber: '+1 (555) 888-8888'
              });
            }}
            className="flex items-center justify-center gap-2 py-2.5 px-3 glass-panel rounded-lg hover:bg-white/5 transition-colors border border-outline-variant/40 text-xs font-semibold cursor-pointer"
          >
            <img
              className="w-4 h-4 invert"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuA_p6gNSWsiaTbuxyo1y7XTwNRFkrP0XoJ9dn9yUUi_DCyj2vdy0M9rUdZ9BuaIVo53BIHIHWE33ctyWKKaawI9viULNCv83_zAZARtWw2q3zANZhXbRX9Can6lVkF3YDCeiBLRavYaEIpfFdYacRoQxLrIf6E7vUZFxAlBK0v4Ui_ph0DYwWJTWyDhpW5055kFdBldlelISYvoYP92GDsn5kXmj8dAi-GVffmCLvhgZQnaq7TE8XJfnA"
              alt="Apple"
            />
            <span>Apple</span>
          </button>
        </div>
      </div>

      {/* Footer view toggler */}
      <footer className="mt-8 text-center z-10">
        <p className="text-sm text-on-surface-variant">
          {isLogin ? 'New to CINEPASS?' : 'Already have an account?'}
          <button
            onClick={() => setIsLogin(!isLogin)}
            className="text-secondary font-bold hover:underline ml-1 cursor-pointer"
          >
            {isLogin ? 'Sign Up' : 'Login'}
          </button>
        </p>
      </footer>
    </div>
  );
}
