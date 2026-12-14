import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useData } from '../context/useData';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Eye, 
  EyeOff, 
  Sparkles, 
  Lock, 
  Mail, 
  Check, 
  User, 
  ArrowRight,
  Loader2,
  AlertCircle
} from 'lucide-react';

export default function Login() {
  const { login, signup } = useData();
  const navigate = useNavigate();

  // Tab state: 'signin' | 'signup'
  const [activeTab, setActiveTab] = useState('signin');
  
  // Sign In states
  const [signInEmail, setSignInEmail] = useState('alex.rivera@taskflowpro.io');
  const [signInPassword, setSignInPassword] = useState('password123');
  const [signInRemember, setSignInRemember] = useState(true);
  const [showSignInPassword, setShowSignInPassword] = useState(false);

  // Sign Up states
  const [signUpName, setSignUpName] = useState('');
  const [signUpEmail, setSignUpEmail] = useState('');
  const [signUpPassword, setSignUpPassword] = useState('');
  const [signUpConfirmPassword, setSignUpConfirmPassword] = useState('');
  const [showSignUpPassword, setShowSignUpPassword] = useState(false);
  const [showSignUpConfirmPassword, setShowSignUpConfirmPassword] = useState(false);

  // Interaction / animation states
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [shake, setShake] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);



  // Compute password strength metrics
  const getPasswordStrength = (pass) => {
    if (!pass) return { score: 0, label: '', color: 'bg-slate-200' };
    let score = 0;
    if (pass.length >= 6) score++;
    if (pass.length >= 10) score++;
    if (/[A-Z]/.test(pass) && /[0-9]/.test(pass)) score++;
    if (/[^A-Za-z0-9]/.test(pass)) score++;
    
    if (score <= 1) return { score: 1, label: 'Weak', color: 'bg-rose-500' };
    if (score === 2 || score === 3) return { score: 2, label: 'Medium', color: 'bg-amber-500' };
    return { score: 3, label: 'Strong', color: 'bg-emerald-500' };
  };

  const passwordStrength = getPasswordStrength(signUpPassword);
  const passwordsMatch = signUpPassword && signUpConfirmPassword 
    ? signUpPassword === signUpConfirmPassword 
    : null;

  // Handle errors and shake the form
  const triggerError = (msg) => {
    setError(msg);
    setShake(true);
    setTimeout(() => setShake(false), 500);
  };

  // Sign In Submit Handler
  const handleSignInSubmit = async (e) => {
    e.preventDefault();
    setError('');

    // Validations
    if (!signInEmail) return triggerError('Email is required');
    if (!signInPassword) return triggerError('Password is required');
    if (!/\S+@\S+\.\S+/.test(signInEmail)) return triggerError('Please enter a valid email address');

    setIsLoading(true);
    
    // Simulate delay
    setTimeout(() => {
      try {
        login(signInEmail, signInPassword);
        setIsSuccess(true);
        setTimeout(() => {
          setIsLoading(false);
          navigate('/');
        }, 1000);
      } catch {
        setIsLoading(false);
        triggerError('Failed to sign in. Please verify credentials.');
      }
    }, 1200);
  };

  // Sign Up Submit Handler
  const handleSignUpSubmit = async (e) => {
    e.preventDefault();
    setError('');

    // Validations
    if (!signUpName.trim()) return triggerError('Full Name is required');
    if (!signUpEmail) return triggerError('Email address is required');
    if (!/\S+@\S+\.\S+/.test(signUpEmail)) return triggerError('Please enter a valid email address');
    if (!signUpPassword) return triggerError('Password is required');
    if (signUpPassword.length < 6) return triggerError('Password must be at least 6 characters');
    if (signUpPassword !== signUpConfirmPassword) return triggerError('Passwords do not match');

    setIsLoading(true);

    // Simulate delay
    setTimeout(() => {
      try {
        signup(signUpName.trim(), signUpEmail, signUpPassword);
        setIsSuccess(true);
        setTimeout(() => {
          setIsLoading(false);
          navigate('/');
        }, 1000);
      } catch {
        setIsLoading(false);
        triggerError('Registration failed. Please try again.');
      }
    }, 1200);
  };

  // Google OAuth flow
  const handleGoogleLogin = () => {
    setError('');
    setIsLoading(true);

    setTimeout(() => {
      login('alex.rivera@taskflowpro.io', 'google-oauth');
      setIsSuccess(true);
      setTimeout(() => {
        setIsLoading(false);
        navigate('/');
      }, 1000);
    }, 1200);
  };

  return (
    <div className="theme-light min-h-screen flex flex-col lg:flex-row bg-[#F8FAFC] text-[#334155] font-sans antialiased overflow-x-hidden">
      
      {/* LEFT COLUMN: Branding & Features */}
      <div className="w-full lg:w-1/2 flex flex-col justify-between p-8 sm:p-12 md:p-16 lg:p-20 bg-[#F1F5F9] relative overflow-hidden border-b lg:border-b-0 lg:border-r border-[#E2E8F0]">
        
        {/* Subtle decorative elements */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(99,102,241,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(99,102,241,0.03)_1px,transparent_1px)] bg-[size:2rem_2rem] pointer-events-none" />
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-gradient-to-tr from-[#6366F1]/10 to-[#8B5CF6]/10 rounded-full blur-3xl opacity-70 animate-pulse pointer-events-none" />
        <div className="absolute bottom-10 left-10 w-72 h-72 bg-gradient-to-br from-[#8B5CF6]/5 to-[#6366F1]/5 rounded-full blur-3xl opacity-50 pointer-events-none" />

        {/* Brand Header */}
        <div className="flex items-center gap-3 relative z-10">
          <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-tr from-[#6366F1] to-[#8B5CF6] text-white font-black text-xl shadow-[0_4px_16px_rgba(99,102,241,0.25)]">
            T
          </div>
          <span className="font-extrabold text-xl tracking-tight bg-gradient-to-r from-[#6366F1] to-[#8B5CF6] bg-clip-text text-transparent">
            TaskFlow Pro
          </span>
        </div>

        {/* Branding Slogan & Subheading */}
        <div className="my-12 lg:my-auto relative z-10 max-w-lg">
          <motion.h1 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl sm:text-5xl font-black tracking-tight text-[#0F172A] leading-tight"
          >
            Plan Smarter. <br />
            <span className="bg-gradient-to-r from-[#6366F1] to-[#8B5CF6] bg-clip-text text-transparent">Work Faster.</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="text-[#64748B] mt-4 text-base sm:text-lg leading-relaxed font-medium"
          >
            Manage tasks, track productivity, and achieve more with a modern workflow platform.
          </motion.p>

          {/* Feature Showcase Cards */}
          <div className="mt-10 space-y-4">
            
            {/* Feature 1 */}
            <motion.div 
              initial={{ opacity: 0, x: -15 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="group p-5 rounded-2xl bg-white border border-[#E2E8F0] shadow-sm hover:shadow-md hover:border-[#6366F1]/30 transition-all duration-300 flex items-start gap-4 cursor-default relative overflow-hidden"
            >
              <div className="flex-shrink-0 w-6 h-6 rounded-full bg-[#6366F1]/10 flex items-center justify-center text-[#6366F1] group-hover:bg-[#6366F1] group-hover:text-white transition-all duration-300 shadow-sm">
                <Check size={14} className="stroke-[3]" />
              </div>
              <div className="space-y-1">
                <h3 className="text-sm font-bold text-[#0F172A] tracking-tight">Visual Task Management</h3>
                <p className="text-xs text-[#64748B] font-semibold">Kanban boards, lists, and calendars.</p>
              </div>
              
              {/* Mini visual overlay indicator */}
              <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-x-2 group-hover:translate-x-0">
                <div className="w-2.5 h-6 rounded bg-[#6366F1]/30" />
                <div className="w-2.5 h-10 rounded bg-[#6366F1]" />
                <div className="w-2.5 h-8 rounded bg-[#8B5CF6]/60" />
              </div>
            </motion.div>

            {/* Feature 2 */}
            <motion.div 
              initial={{ opacity: 0, x: -15 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.45 }}
              className="group p-5 rounded-2xl bg-white border border-[#E2E8F0] shadow-sm hover:shadow-md hover:border-[#6366F1]/30 transition-all duration-300 flex items-start gap-4 cursor-default relative overflow-hidden"
            >
              <div className="flex-shrink-0 w-6 h-6 rounded-full bg-[#6366F1]/10 flex items-center justify-center text-[#6366F1] group-hover:bg-[#6366F1] group-hover:text-white transition-all duration-300 shadow-sm">
                <Check size={14} className="stroke-[3]" />
              </div>
              <div className="space-y-1">
                <h3 className="text-sm font-bold text-[#0F172A] tracking-tight">Productivity Analytics</h3>
                <p className="text-xs text-[#64748B] font-semibold">Track performance and progress.</p>
              </div>

              {/* Mini chart overlay */}
              <div className="absolute right-3 bottom-2 flex items-end gap-1 opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-2 group-hover:translate-y-0 h-8">
                <div className="w-1.5 h-3 bg-[#E2E8F0] rounded-t" />
                <div className="w-1.5 h-5 bg-[#E2E8F0] rounded-t" />
                <div className="w-1.5 h-4 bg-[#6366F1]/50 rounded-t animate-pulse" />
                <div className="w-1.5 h-7 bg-[#6366F1] rounded-t" />
                <div className="w-1.5 h-6 bg-[#8B5CF6] rounded-t" />
              </div>
            </motion.div>

            {/* Feature 3 */}
            <motion.div 
              initial={{ opacity: 0, x: -15 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="group p-5 rounded-2xl bg-white border border-[#E2E8F0] shadow-sm hover:shadow-md hover:border-[#6366F1]/30 transition-all duration-300 flex items-start gap-4 cursor-default relative overflow-hidden"
            >
              <div className="flex-shrink-0 w-6 h-6 rounded-full bg-[#6366F1]/10 flex items-center justify-center text-[#6366F1] group-hover:bg-[#6366F1] group-hover:text-white transition-all duration-300 shadow-sm">
                <Check size={14} className="stroke-[3]" />
              </div>
              <div className="space-y-1">
                <h3 className="text-sm font-bold text-[#0F172A] tracking-tight">Team Collaboration</h3>
                <p className="text-xs text-[#64748B] font-semibold">Work together efficiently.</p>
              </div>

              {/* Overlapping avatars preview overlay */}
              <div className="absolute right-4 top-1/2 -translate-y-1/2 flex -space-x-2.5 opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-x-2 group-hover:translate-x-0">
                <div className="w-6 h-6 rounded-full bg-indigo-500 border-2 border-white flex items-center justify-center text-[8px] font-bold text-white shadow-sm">AR</div>
                <div className="w-6 h-6 rounded-full bg-violet-500 border-2 border-white flex items-center justify-center text-[8px] font-bold text-white shadow-sm">JD</div>
                <div className="w-6 h-6 rounded-full bg-pink-500 border-2 border-white flex items-center justify-center text-[8px] font-bold text-white shadow-sm">SK</div>
              </div>
            </motion.div>

          </div>
        </div>

        {/* Branding Footer */}
        <div className="text-xs font-semibold text-[#64748B] relative z-10 flex items-center gap-1.5 mt-8 lg:mt-0">
          <Sparkles size={14} className="text-[#6366F1]" />
          <span>TaskFlow Pro v2.5 Auth Layer</span>
        </div>
      </div>

      {/* RIGHT COLUMN: Authentication Card */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-12 md:p-16 lg:p-20 bg-[#F8FAFC] relative overflow-hidden">
        
        {/* Floating gradient highlights */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gradient-to-tr from-[#6366F1]/5 to-[#8B5CF6]/5 rounded-full blur-3xl pointer-events-none" />

        <motion.div
          animate={shake ? { x: [-10, 10, -10, 10, -5, 5, 0] } : {}}
          transition={{ duration: 0.5 }}
          className="w-full max-w-md bg-white rounded-3xl border border-[#E2E8F0] shadow-xl p-8 sm:p-10 relative overflow-hidden z-10"
        >
          {/* Card top gradient bar */}
          <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#6366F1] to-[#8B5CF6]" />

          {/* SUCCESS ANIMATION OVERLAY */}
          <AnimatePresence>
            {isSuccess && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 bg-white z-50 flex flex-col items-center justify-center p-6 text-center"
              >
                <motion.div 
                  initial={{ scale: 0.5, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className="w-20 h-20 rounded-full bg-emerald-50 text-emerald-500 flex items-center justify-center mb-6 shadow-sm border border-emerald-100"
                >
                  <Check size={40} className="stroke-[3]" />
                </motion.div>
                <motion.h2 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="text-2xl font-black text-[#0F172A] tracking-tight"
                >
                  Welcome to TaskFlow Pro
                </motion.h2>
                <motion.p 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="text-sm text-[#64748B] mt-2 font-semibold"
                >
                  Preparing your workspace environment...
                </motion.p>
                <Loader2 className="w-6 h-6 animate-spin text-[#6366F1] mt-8" />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Toggle Tabs Switcher */}
          <div className="flex p-1 bg-[#F1F5F9] rounded-xl relative z-10 w-full mb-8">
            <button
              onClick={() => { setActiveTab('signin'); setError(''); }}
              disabled={isLoading}
              role="tab"
              aria-selected={activeTab === 'signin'}
              className={`flex-1 py-2 text-xs sm:text-sm font-bold rounded-lg relative transition-all duration-300 outline-none focus-visible:ring-2 focus-visible:ring-[#6366F1]/30 ${
                activeTab === 'signin' 
                  ? 'text-[#0F172A]' 
                  : 'text-[#64748B] hover:text-[#334155]'
              }`}
            >
              {activeTab === 'signin' && (
                <motion.div
                  layoutId="activeTabPill"
                  className="absolute inset-0 bg-white rounded-lg shadow-sm border border-[#E2E8F0]"
                  transition={{ type: 'spring', stiffness: 350, damping: 25 }}
                />
              )}
              <span className="relative z-10 flex items-center justify-center gap-1.5">
                Sign In
              </span>
            </button>
            <button
              onClick={() => { setActiveTab('signup'); setError(''); }}
              disabled={isLoading}
              role="tab"
              aria-selected={activeTab === 'signup'}
              className={`flex-1 py-2 text-xs sm:text-sm font-bold rounded-lg relative transition-all duration-300 outline-none focus-visible:ring-2 focus-visible:ring-[#6366F1]/30 ${
                activeTab === 'signup' 
                  ? 'text-[#0F172A]' 
                  : 'text-[#64748B] hover:text-[#334155]'
              }`}
            >
              {activeTab === 'signup' && (
                <motion.div
                  layoutId="activeTabPill"
                  className="absolute inset-0 bg-white rounded-lg shadow-sm border border-[#E2E8F0]"
                  transition={{ type: 'spring', stiffness: 350, damping: 25 }}
                />
              )}
              <span className="relative z-10 flex items-center justify-center gap-1.5">
                Sign Up
              </span>
            </button>
          </div>

          {/* Validation/Error alerts */}
          <AnimatePresence>
            {error && (
              <motion.div
                initial={{ opacity: 0, height: 0, y: -10 }}
                animate={{ opacity: 1, height: 'auto', y: 0 }}
                exit={{ opacity: 0, height: 0, y: -10 }}
                className="mb-5 p-3.5 bg-rose-50 border border-rose-100 text-rose-600 rounded-xl text-xs flex items-start gap-2.5 font-semibold"
              >
                <AlertCircle size={15} className="mt-0.5 flex-shrink-0" />
                <span>{error}</span>
              </motion.div>
            )}
          </AnimatePresence>

          {/* ACTIVE FORM RENDER */}
          <AnimatePresence mode="wait">
            {activeTab === 'signin' ? (
              
              /* SIGN IN FORM */
              <motion.div
                key="signin"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.25 }}
              >
                <div className="mb-6">
                  <h2 className="text-2xl font-black text-[#0F172A] tracking-tight">Welcome Back</h2>
                  <p className="text-xs text-[#64748B] font-semibold mt-1">Please enter your login details to access TaskFlow Pro.</p>
                </div>

                <form onSubmit={handleSignInSubmit} className="space-y-4">
                  {/* Email Input */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-[#64748B] uppercase tracking-wider block">Email Address</label>
                    <div className="relative">
                      <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-[#64748B]">
                        <Mail size={16} />
                      </span>
                      <input
                        type="email"
                        disabled={isLoading}
                        value={signInEmail}
                        onChange={(e) => setSignInEmail(e.target.value)}
                        className="w-full pl-10 pr-4 py-2.5 text-sm rounded-xl border border-[#E2E8F0] text-[#0F172A] placeholder-[#64748B] bg-[#F8FAFC] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#6366F1]/20 focus:border-[#6366F1] transition-all shadow-sm focus:shadow-[0_0_12px_rgba(99,102,241,0.08)] outline-none"
                        placeholder="name@company.com"
                        required
                      />
                    </div>
                  </div>

                  {/* Password Input */}
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <label className="text-xs font-bold text-[#64748B] uppercase tracking-wider block">Password</label>
                      <a 
                        href="#forgot" 
                        onClick={(e) => { e.preventDefault(); triggerError('Password reset link simulated.'); }}
                        className="text-xs font-bold text-[#6366F1] hover:underline"
                      >
                        Forgot Password?
                      </a>
                    </div>
                    <div className="relative">
                      <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-[#64748B]">
                        <Lock size={16} />
                      </span>
                      <input
                        type={showSignInPassword ? 'text' : 'password'}
                        disabled={isLoading}
                        value={signInPassword}
                        onChange={(e) => setSignInPassword(e.target.value)}
                        className="w-full pl-10 pr-10 py-2.5 text-sm rounded-xl border border-[#E2E8F0] text-[#0F172A] placeholder-[#64748B] bg-[#F8FAFC] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#6366F1]/20 focus:border-[#6366F1] transition-all shadow-sm focus:shadow-[0_0_12px_rgba(99,102,241,0.08)] outline-none"
                        placeholder="••••••••••••"
                        required
                      />
                      <button
                        type="button"
                        onClick={() => setShowSignInPassword(!showSignInPassword)}
                        className="absolute inset-y-0 right-0 pr-3 flex items-center text-[#64748B] hover:text-[#0F172A] transition-colors"
                      >
                        {showSignInPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                      </button>
                    </div>
                  </div>

                  {/* Remember Me Checkbox */}
                  <div className="flex items-center gap-2.5 py-1">
                    <input
                      type="checkbox"
                      id="remember-me"
                      disabled={isLoading}
                      checked={signInRemember}
                      onChange={(e) => setSignInRemember(e.target.checked)}
                      className="w-4.5 h-4.5 rounded border-[#E2E8F0] text-[#6366F1] focus:ring-[#6366F1] transition-colors cursor-pointer"
                    />
                    <label 
                      htmlFor="remember-me" 
                      className="text-xs text-[#334155] font-semibold cursor-pointer select-none"
                    >
                      Remember me for 30 days
                    </label>
                  </div>

                  {/* Submit CTA */}
                  <motion.button
                    type="submit"
                    disabled={isLoading}
                    whileTap={{ scale: 0.98 }}
                    className="w-full py-3 px-4 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-[#6366F1] to-[#8B5CF6] hover:opacity-95 disabled:opacity-50 transition-all shadow-md shadow-indigo-500/10 flex items-center justify-center gap-2 mt-2 outline-none focus:ring-2 focus:ring-[#6366F1] cursor-pointer"
                  >
                    {isLoading ? (
                      <Loader2 className="w-5 h-5 animate-spin" />
                    ) : (
                      <>
                        <span>Sign In</span>
                        <ArrowRight size={16} />
                      </>
                    )}
                  </motion.button>
                </form>

                {/* Separator Divider */}
                <div className="flex items-center my-6">
                  <div className="flex-1 border-t border-[#E2E8F0]" />
                  <span className="px-3 text-[10px] text-[#64748B] uppercase tracking-wider font-bold">Or continue with</span>
                  <div className="flex-1 border-t border-[#E2E8F0]" />
                </div>

                {/* Google Login CTA */}
                <motion.button
                  type="button"
                  onClick={handleGoogleLogin}
                  disabled={isLoading}
                  whileTap={{ scale: 0.98 }}
                  aria-label="Continue with Google (simulated demo sign-in)"
                  title="Simulated Google sign-in for demo purposes"
                  className="w-full flex items-center justify-center gap-2.5 py-2.5 px-4 rounded-xl border border-[#E2E8F0] bg-white hover:bg-[#F8FAFC] text-xs font-bold text-[#334155] hover:text-[#0F172A] active:scale-98 transition-all shadow-sm outline-none focus:ring-2 focus:ring-[#6366F1]/10 cursor-pointer"
                >
                  <svg className="w-4.5 h-4.5" aria-hidden="true" viewBox="0 0 24 24">
                    <path
                      fill="#EA4335"
                      d="M12.24 10.285V14.4h6.887c-.648 2.41-2.519 4.2-5.136 4.2A5.645 5.645 0 0 1 8.32 12.96a5.645 5.645 0 0 1 5.671-5.64 5.535 5.535 0 0 1 3.84 1.503l3.078-3.078C18.99 3.896 16.63 2.76 13.99 2.76A10.2 10.2 0 0 0 3.79 12.96a10.2 10.2 0 0 0 10.2 10.2 9.9 9.9 0 0 0 10.02-10.2H12.24z"
                    />
                  </svg>
                  <span>Continue with Google</span>
                  <span className="text-[10px] font-semibold text-[#64748B] bg-[#F1F5F9] px-1.5 py-0.5 rounded-md border border-[#E2E8F0]">
                    Simulated Demo
                  </span>
                </motion.button>

                {/* Bottom Toggle Text */}
                <div className="text-center mt-6">
                  <p className="text-xs text-[#64748B] font-semibold">
                    Don't have an account?{' '}
                    <button
                      onClick={() => { setActiveTab('signup'); setError(''); }}
                      disabled={isLoading}
                      className="text-[#6366F1] font-bold hover:underline"
                    >
                      Sign Up
                    </button>
                  </p>
                </div>
              </motion.div>

            ) : (

              /* SIGN UP FORM */
              <motion.div
                key="signup"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.25 }}
              >
                <div className="mb-6">
                  <h2 className="text-2xl font-black text-[#0F172A] tracking-tight">Create Account</h2>
                  <p className="text-xs text-[#64748B] font-semibold mt-1">Join TaskFlow Pro to plan, track, and collaborate.</p>
                </div>

                <form onSubmit={handleSignUpSubmit} className="space-y-3.5">
                  
                  {/* Name Input */}
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-[#64748B] uppercase tracking-wider block">Full Name</label>
                    <div className="relative">
                      <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-[#64748B]">
                        <User size={16} />
                      </span>
                      <input
                        type="text"
                        disabled={isLoading}
                        value={signUpName}
                        onChange={(e) => setSignUpName(e.target.value)}
                        className="w-full pl-10 pr-4 py-2.2 text-sm rounded-xl border border-[#E2E8F0] text-[#0F172A] placeholder-[#64748B] bg-[#F8FAFC] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#6366F1]/20 focus:border-[#6366F1] transition-all shadow-sm focus:shadow-[0_0_12px_rgba(99,102,241,0.08)] outline-none"
                        placeholder="Alex Rivera"
                        required
                      />
                    </div>
                  </div>

                  {/* Email Input */}
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-[#64748B] uppercase tracking-wider block">Email Address</label>
                    <div className="relative">
                      <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-[#64748B]">
                        <Mail size={16} />
                      </span>
                      <input
                        type="email"
                        disabled={isLoading}
                        value={signUpEmail}
                        onChange={(e) => setSignUpEmail(e.target.value)}
                        className="w-full pl-10 pr-4 py-2.2 text-sm rounded-xl border border-[#E2E8F0] text-[#0F172A] placeholder-[#64748B] bg-[#F8FAFC] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#6366F1]/20 focus:border-[#6366F1] transition-all shadow-sm focus:shadow-[0_0_12px_rgba(99,102,241,0.08)] outline-none"
                        placeholder="alex.rivera@taskflowpro.io"
                        required
                      />
                    </div>
                  </div>

                  {/* Password Input */}
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-[#64748B] uppercase tracking-wider block">Password</label>
                    <div className="relative">
                      <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-[#64748B]">
                        <Lock size={16} />
                      </span>
                      <input
                        type={showSignUpPassword ? 'text' : 'password'}
                        disabled={isLoading}
                        value={signUpPassword}
                        onChange={(e) => setSignUpPassword(e.target.value)}
                        className="w-full pl-10 pr-10 py-2.2 text-sm rounded-xl border border-[#E2E8F0] text-[#0F172A] placeholder-[#64748B] bg-[#F8FAFC] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#6366F1]/20 focus:border-[#6366F1] transition-all shadow-sm focus:shadow-[0_0_12px_rgba(99,102,241,0.08)] outline-none"
                        placeholder="••••••••••••"
                        required
                      />
                      <button
                        type="button"
                        onClick={() => setShowSignUpPassword(!showSignUpPassword)}
                        className="absolute inset-y-0 right-0 pr-3 flex items-center text-[#64748B] hover:text-[#0F172A] transition-colors"
                      >
                        {showSignUpPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                      </button>
                    </div>

                    {/* Password Strength Indicator */}
                    {signUpPassword && (
                      <div className="mt-2 space-y-1">
                        <div className="flex items-center justify-between text-[10px]">
                          <span className="text-[#64748B] font-bold">Password Strength:</span>
                          <span className={`font-black uppercase tracking-wider ${
                            passwordStrength.score === 1 
                              ? 'text-rose-500' 
                              : passwordStrength.score === 2 
                                ? 'text-amber-500' 
                                : 'text-emerald-500'
                          }`}>
                            {passwordStrength.label}
                          </span>
                        </div>
                        <div className="flex gap-1 h-1">
                          <div className={`flex-1 rounded-full transition-all duration-300 ${passwordStrength.score >= 1 ? passwordStrength.color : 'bg-slate-200'}`} />
                          <div className={`flex-1 rounded-full transition-all duration-300 ${passwordStrength.score >= 2 ? passwordStrength.color : 'bg-slate-200'}`} />
                          <div className={`flex-1 rounded-full transition-all duration-300 ${passwordStrength.score >= 3 ? passwordStrength.color : 'bg-slate-200'}`} />
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Confirm Password Input */}
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-[#64748B] uppercase tracking-wider block">Confirm Password</label>
                    <div className="relative">
                      <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-[#64748B]">
                        <Lock size={16} />
                      </span>
                      <input
                        type={showSignUpConfirmPassword ? 'text' : 'password'}
                        disabled={isLoading}
                        value={signUpConfirmPassword}
                        onChange={(e) => setSignUpConfirmPassword(e.target.value)}
                        className="w-full pl-10 pr-10 py-2.2 text-sm rounded-xl border border-[#E2E8F0] text-[#0F172A] placeholder-[#64748B] bg-[#F8FAFC] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#6366F1]/20 focus:border-[#6366F1] transition-all shadow-sm focus:shadow-[0_0_12px_rgba(99,102,241,0.08)] outline-none"
                        placeholder="••••••••••••"
                        required
                      />
                      <button
                        type="button"
                        onClick={() => setShowSignUpConfirmPassword(!showSignUpConfirmPassword)}
                        className="absolute inset-y-0 right-0 pr-3 flex items-center text-[#64748B] hover:text-[#0F172A] transition-colors"
                      >
                        {showSignUpConfirmPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                      </button>
                    </div>

                    {/* Passwords Match Indicator */}
                    {signUpConfirmPassword && (
                      <div className="mt-1 flex items-center justify-end text-[10px]">
                        {passwordsMatch ? (
                          <span className="text-emerald-500 font-bold flex items-center gap-1">
                            <Check size={11} className="stroke-[3]" /> Passwords match
                          </span>
                        ) : (
                          <span className="text-rose-500 font-bold">Passwords do not match</span>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Submit CTA */}
                  <motion.button
                    type="submit"
                    disabled={isLoading || (signUpPassword && signUpConfirmPassword && !passwordsMatch)}
                    whileTap={{ scale: 0.98 }}
                    className="w-full py-3 px-4 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-[#6366F1] to-[#8B5CF6] hover:opacity-95 disabled:opacity-50 transition-all shadow-md shadow-indigo-500/10 flex items-center justify-center gap-2 mt-3 outline-none focus:ring-2 focus:ring-[#6366F1] cursor-pointer"
                  >
                    {isLoading ? (
                      <Loader2 className="w-5 h-5 animate-spin" />
                    ) : (
                      <>
                        <span>Create Account</span>
                        <ArrowRight size={16} />
                      </>
                    )}
                  </motion.button>
                </form>

                {/* Separator Divider */}
                <div className="flex items-center my-5">
                  <div className="flex-1 border-t border-[#E2E8F0]" />
                  <span className="px-3 text-[10px] text-[#64748B] uppercase tracking-wider font-bold">Or continue with</span>
                  <div className="flex-1 border-t border-[#E2E8F0]" />
                </div>

                {/* Google Login CTA */}
                <motion.button
                  type="button"
                  onClick={handleGoogleLogin}
                  disabled={isLoading}
                  whileTap={{ scale: 0.98 }}
                  aria-label="Continue with Google (simulated demo sign-in)"
                  title="Simulated Google sign-in for demo purposes"
                  className="w-full flex items-center justify-center gap-2.5 py-2.5 px-4 rounded-xl border border-[#E2E8F0] bg-white hover:bg-[#F8FAFC] text-xs font-bold text-[#334155] hover:text-[#0F172A] active:scale-98 transition-all shadow-sm outline-none focus:ring-2 focus:ring-[#6366F1]/10 cursor-pointer"
                >
                  <svg className="w-4.5 h-4.5" aria-hidden="true" viewBox="0 0 24 24">
                    <path
                      fill="#EA4335"
                      d="M12.24 10.285V14.4h6.887c-.648 2.41-2.519 4.2-5.136 4.2A5.645 5.645 0 0 1 8.32 12.96a5.645 5.645 0 0 1 5.671-5.64 5.535 5.535 0 0 1 3.84 1.503l3.078-3.078C18.99 3.896 16.63 2.76 13.99 2.76A10.2 10.2 0 0 0 3.79 12.96a10.2 10.2 0 0 0 10.2 10.2 9.9 9.9 0 0 0 10.02-10.2H12.24z"
                    />
                  </svg>
                  <span>Continue with Google</span>
                  <span className="text-[10px] font-semibold text-[#64748B] bg-[#F1F5F9] px-1.5 py-0.5 rounded-md border border-[#E2E8F0]">
                    Simulated Demo
                  </span>
                </motion.button>

                {/* Bottom Toggle Text */}
                <div className="text-center mt-5">
                  <p className="text-xs text-[#64748B] font-semibold">
                    Already have an account?{' '}
                    <button
                      onClick={() => { setActiveTab('signin'); setError(''); }}
                      disabled={isLoading}
                      className="text-[#6366F1] font-bold hover:underline"
                    >
                      Sign In
                    </button>
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Interactive Demo Disclosure */}
          <div
            role="note"
            aria-label="Interactive demo notice"
            className="mt-6 pt-4 border-t border-[#E2E8F0]"
          >
            <p className="text-[11px] leading-relaxed text-[#64748B] font-medium">
              <span className="font-bold text-[#334155]">Interactive Demo</span> — This application uses simulated authentication, including the Google sign-in option. Tasks and preferences are stored locally in your browser. No real account or cloud synchronization is provided.
            </p>
          </div>

        </motion.div>
      </div>

    </div>
  );
}
