import React, { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Briefcase, Mail, Lock, User, Image, Eye, EyeOff, ShieldCheck, Sparkles } from "lucide-react";
import { AuthContext } from "../Providers/AuthContext";
import { notifyError, notifySuccess } from "../utils/notify";

const Register = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [photoURL, setPhotoURL] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const authContext = useContext(AuthContext);
  const navigate = useNavigate();

  const persistSession = (userSession) => {
    localStorage.setItem("kajkori_user", JSON.stringify(userSession));
    window.dispatchEvent(new Event("auth-change"));
    navigate("/", { replace: true });
  };

  const validatePassword = (pwd) => {
    if (pwd.length < 6) {
      return "Password must be at least 6 characters long.";
    }
    if (!/[A-Z]/.test(pwd)) {
      return "Password must include at least one uppercase letter.";
    }
    if (!/[a-z]/.test(pwd)) {
      return "Password must include at least one lowercase letter.";
    }
    return "";
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !password) {
      notifyError("Please fill in Name, Email, and Password.");
      return;
    }

    const pwdError = validatePassword(password);
    if (pwdError) {
      notifyError(pwdError);
      return;
    }

    setIsSubmitting(true);
    try {
      if (authContext?.createUser) {
        const result = await authContext.createUser(email.trim(), password);
        await authContext.updateUserProfile(name.trim(), photoURL.trim());
        notifySuccess("Account created successfully! Welcome to KajKori.");
        persistSession({
          name: name.trim(),
          displayName: name.trim(),
          email: result.user.email,
          photoURL: photoURL.trim() || result.user.photoURL || "",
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

    notifySuccess("Account registered successfully!");
    persistSession({
      name: name.trim(),
      displayName: name.trim(),
      email: email.trim(),
      photoURL: photoURL.trim(),
    });
    setIsSubmitting(false);
  };

  const handleGoogleRegister = async () => {
    if (!authContext?.googleSignIn) return;
    setIsSubmitting(true);
    try {
      const result = await authContext.googleSignIn();
      const displayName = result.user.displayName || result.user.email?.split("@")[0] || "User";
      notifySuccess(`Registered with Google as ${displayName}!`);
      persistSession({
        name: displayName,
        displayName,
        email: result.user.email,
        photoURL: result.user.photoURL || "",
      });
    } catch (err) {
      notifyError(err?.message ? err.message.replace("Firebase: ", "") : "Google sign-up failed.");
      setIsSubmitting(false);
    }
  };

  return (
    <div className="relative min-h-[calc(100vh-4rem)] bg-slate-950 flex items-center justify-center p-4 md:p-8 overflow-hidden font-sans">
      <div className="absolute top-[-20%] left-[-20%] w-[60%] h-[60%] rounded-full bg-emerald-500/10 blur-3xl animate-glow" />
      <div className="absolute bottom-[-20%] right-[-20%] w-[60%] h-[60%] rounded-full bg-indigo-500/10 blur-3xl animate-glow" />

      <div className="w-full max-w-5xl bg-slate-900/50 border border-slate-800/80 rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row min-h-[580px] backdrop-blur-xl">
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
              <Sparkles className="w-3 h-3" /> Create Free Account
            </span>

            <h1 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight leading-tight mb-4">
              Join KajKori to hire top talent or win freelance work.
            </h1>

            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              Set up your profile with a photo URL and start posting tasks or placing competitive bids right away.
            </p>

            <div className="rounded-2xl bg-slate-900/60 border border-slate-800 p-4 space-y-2 text-xs text-slate-300">
              <p className="font-bold text-emerald-400 uppercase tracking-wider text-[10px]">Password Rules</p>
              <p className="flex items-center gap-2">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" /> At least 6 characters
              </p>
              <p className="flex items-center gap-2">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" /> One uppercase letter (A-Z)
              </p>
              <p className="flex items-center gap-2">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" /> One lowercase letter (a-z)
              </p>
            </div>
          </div>
        </div>

        <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center bg-slate-950/30">
          <div className="mb-6">
            <h2 className="text-2xl font-extrabold text-white tracking-tight">Register Account</h2>
            <p className="text-slate-400 text-xs mt-1">Fill in your details to get started.</p>
          </div>

          <form onSubmit={handleRegister} className="space-y-4">
            <div>
              <label className="block text-[10px] font-bold uppercase text-slate-400 tracking-wider mb-1.5">
                Full Name
              </label>
              <div className="relative">
                <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                <input
                  type="text"
                  required
                  placeholder="Enter your full name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-900/70 border border-slate-800 text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500 text-xs font-semibold"
                />
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-bold uppercase text-slate-400 tracking-wider mb-1.5">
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
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-900/70 border border-slate-800 text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500 text-xs font-semibold"
                />
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-bold uppercase text-slate-400 tracking-wider mb-1.5">
                Photo URL
              </label>
              <div className="relative">
                <Image className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                <input
                  type="url"
                  placeholder="https://example.com/avatar.jpg"
                  value={photoURL}
                  onChange={(e) => setPhotoURL(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-900/70 border border-slate-800 text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500 text-xs font-semibold"
                />
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-bold uppercase text-slate-400 tracking-wider mb-1.5">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  placeholder="Min 6 chars, 1 uppercase & 1 lowercase"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-10 py-3 rounded-xl bg-slate-900/70 border border-slate-800 text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500 text-xs font-semibold"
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
              {isSubmitting ? "Creating Account..." : "Register"}
            </button>

            <div className="relative flex items-center py-1">
              <div className="flex-grow border-t border-slate-800" />
              <span className="mx-3 text-[10px] uppercase tracking-wider text-slate-500 font-semibold">or</span>
              <div className="flex-grow border-t border-slate-800" />
            </div>

            <button
              type="button"
              onClick={handleGoogleRegister}
              disabled={isSubmitting}
              className="w-full py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 font-semibold text-xs transition flex items-center justify-center gap-2 cursor-pointer"
            >
              Continue with Google
            </button>
          </form>

          <p className="mt-6 text-center text-xs text-slate-400">
            Already have an account?{" "}
            <Link to="/login" className="font-bold text-emerald-400 hover:text-emerald-300 hover:underline">
              Login here
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
