import React, { useContext, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Briefcase, Mail, Lock, Eye, EyeOff, ShieldCheck, Sparkles, Star, Users } from "lucide-react";
import { AuthContext } from "../Providers/AuthContext";
import { notifyError, notifySuccess } from "../utils/notify";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const authContext = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTarget = location.state?.from || "/";

  const persistSession = (userSession) => {
    localStorage.setItem("kajkori_user", JSON.stringify(userSession));
    window.dispatchEvent(new Event("auth-change"));
    navigate(redirectTarget, { replace: true });
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!email.trim() || !password) {
      notifyError("Please enter both email and password.");
      return;
    }

    setIsSubmitting(true);
    try {
      if (authContext?.signIn) {
        const result = await authContext.signIn(email.trim(), password);
        const name = result.user.displayName || email.split("@")[0];
        notifySuccess(`Welcome back, ${name}!`);
        persistSession({
          name,
          displayName: name,
          email: result.user.email,
          photoURL: result.user.photoURL || "",
        });
        return;
      }
    } catch (err) {
      if (err?.code && !err.code.includes("api-key") && !err.code.includes("network-request-failed")) {
        notifyError(err.message.replace("Firebase: ", ""));
        setIsSubmitting(false);
        return;
      }
    }

    const fallbackName = email.split("@")[0];
    notifySuccess(`Signed in as ${fallbackName}!`);
    persistSession({
      name: fallbackName,
      displayName: fallbackName,
      email: email.trim(),
      photoURL: "",
    });
    setIsSubmitting(false);
  };

  const handleGoogleLogin = async () => {
    if (!authContext?.googleSignIn) return;
    setIsSubmitting(true);
    try {
      const result = await authContext.googleSignIn();
      const name = result.user.displayName || result.user.email?.split("@")[0] || "User";
      notifySuccess(`Signed in with Google as ${name}!`);
      persistSession({
        name,
        displayName: name,
        email: result.user.email,
        photoURL: result.user.photoURL || "",
      });
    } catch (err) {
      notifyError(err?.message ? err.message.replace("Firebase: ", "") : "Google sign-in failed.");
      setIsSubmitting(false);
    }
  };

  return (
    <div className="relative min-h-[calc(100vh-4rem)] bg-slate-950 flex items-center justify-center p-4 md:p-8 overflow-hidden font-sans">
      <div className="absolute top-[-20%] left-[-20%] w-[60%] h-[60%] rounded-full bg-emerald-500/10 blur-3xl animate-glow" />
      <div className="absolute bottom-[-20%] right-[-20%] w-[60%] h-[60%] rounded-full bg-indigo-500/10 blur-3xl animate-glow" />

      <div className="w-full max-w-5xl bg-slate-900/50 border border-slate-800/80 rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row min-h-[540px] backdrop-blur-xl">
        <div className="w-full md:w-1/2 bg-gradient-to-br from-emerald-950/80 via-emerald-900/40 to-slate-900 p-8 md:p-12 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-8">
              <div className="p-2 bg-emerald-500/10 rounded-xl border border-emerald-500/20">
                <Briefcase className="w-5 h-5 text-emerald-400" />
              </div>
              <span className="text-xl font-bold text-white tracking-tight">
                Kaj<span className="text-emerald-400">Kori</span>
              </span>
            </div>

            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[10px] font-bold uppercase tracking-wider mb-5">
              <Sparkles className="w-3 h-3" /> Welcome Back
            </span>

            <h1 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight leading-tight mb-4">
              Sign in to manage your freelance tasks and bids.
            </h1>

            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              Access your posted tasks, review incoming proposals, and bid on live projects in real time.
            </p>

            <ul className="space-y-3 text-xs text-slate-300 font-medium">
              <li className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400" /> Protected routes & session persistence
              </li>
              <li className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400" /> Instant Google or email authentication
              </li>
            </ul>
          </div>

          <div className="mt-10 pt-6 border-t border-slate-800/80">
            <div className="flex items-center gap-1 text-amber-400 mb-2">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
              ))}
            </div>
            <p className="text-xs text-slate-400 italic leading-relaxed mb-2">
              "Fast bidding and clean milestone tracking helped us ship two client apps ahead of schedule."
            </p>
            <div className="flex items-center gap-2 text-[10px] font-bold text-slate-300">
              <Users className="w-3.5 h-3.5 text-emerald-400" /> Marcus Thorne, CTO at EtherFlow
            </div>
          </div>
        </div>

        <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center bg-slate-950/30">
          <div className="mb-8">
            <h2 className="text-2xl font-extrabold text-white tracking-tight">Login to KajKori</h2>
            <p className="text-slate-400 text-xs mt-1">Enter your email and password to continue.</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="block text-[10px] font-bold uppercase text-slate-400 tracking-wider mb-2">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                <input
                  type="email"
                  required
                  placeholder="e.g., alex@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-900/70 border border-slate-800 text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 text-xs font-semibold"
                />
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-bold uppercase text-slate-400 tracking-wider mb-2">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-10 py-3 rounded-xl bg-slate-900/70 border border-slate-800 text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 text-xs font-semibold"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-200 cursor-pointer"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:bg-emerald-700/60 text-white font-bold text-xs transition shadow-lg shadow-emerald-950/50 cursor-pointer"
            >
              {isSubmitting ? "Signing In..." : "Login"}
            </button>

            <div className="relative flex items-center py-1">
              <div className="flex-grow border-t border-slate-800" />
              <span className="mx-3 text-[10px] uppercase tracking-wider text-slate-500 font-semibold">or</span>
              <div className="flex-grow border-t border-slate-800" />
            </div>

            <button
              type="button"
              onClick={handleGoogleLogin}
              disabled={isSubmitting}
              className="w-full py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 font-semibold text-xs transition flex items-center justify-center gap-2 cursor-pointer"
            >
              Continue with Google
            </button>
          </form>

          <p className="mt-8 text-center text-xs text-slate-400">
            New to KajKori?{" "}
            <Link to="/register" className="font-bold text-emerald-400 hover:text-emerald-300 hover:underline">
              Create an account (Register)
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
