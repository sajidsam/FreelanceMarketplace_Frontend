import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Briefcase, Mail, Send, Github, Linkedin, Twitter, Facebook, ArrowUpRight, Phone, MapPin, X, FileText } from "lucide-react";
import { notifySuccess } from "../utils/notify";

const Footer = () => {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [showTerms, setShowTerms] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    const cleaned = email.trim();
    if (cleaned) {
      localStorage.setItem("kajkori_newsletter_email", cleaned);
      setSubscribed(true);
      setEmail("");
      notifySuccess("Subscribed to KajKori updates!");
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  return (
    <footer className="bg-slate-900 border-t border-slate-800 text-slate-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12">
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-emerald-900/40 via-emerald-800/20 to-slate-900 border border-emerald-500/20 p-8 md:p-12 mb-16">
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-3">
                Join the KajKori community
              </h3>
              <p className="text-slate-300 max-w-md text-sm md:text-base leading-relaxed">
                Stay updated with the latest remote freelance opportunities, tips, and platform updates delivered straight to your inbox.
              </p>
            </div>
            <div>
              <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-grow">
                  <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    placeholder="Enter your email address"
                    className="w-full pl-11 pr-4 py-3 rounded-xl bg-slate-950/80 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all text-sm"
                  />
                </div>
                <button
                  type="submit"
                  className="px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold transition-all flex items-center justify-center gap-2 hover:scale-[1.02] active:scale-[0.98] text-sm cursor-pointer shadow-lg shadow-emerald-950/50"
                >
                  {subscribed ? (
                    "Subscribed!"
                  ) : (
                    <>
                      Subscribe <Send className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>
              <p className="text-xs text-slate-500 mt-3 text-center sm:text-left">
                We value your privacy. Unsubscribe at any time.
              </p>
            </div>
          </div>
          <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl -z-10 translate-x-20 -translate-y-20" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 border-b border-slate-800 pb-12">
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2">
              <div className="p-2 bg-emerald-950/60 rounded-xl border border-emerald-500/20">
                <Briefcase className="w-5 h-5 text-emerald-500" />
              </div>
              <span className="text-xl font-bold text-white">
                Kaj<span className="text-emerald-500">Kori</span>
              </span>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed">
              A freelance task marketplace helping clients find skilled specialists and freelancers win rewarding projects based on skills, budget, and deadlines.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-slate-200 mb-4">
              Marketplace
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/browse-tasks" className="hover:text-emerald-400 transition flex items-center gap-1 group">
                  Browse Tasks <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
                </Link>
              </li>
              <li>
                <Link to="/add-task" className="hover:text-emerald-400 transition flex items-center gap-1 group">
                  Add Task <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
                </Link>
              </li>
              <li>
                <Link to="/my-tasks" className="hover:text-emerald-400 transition flex items-center gap-1 group">
                  My Posted Tasks <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-slate-200 mb-4">
              Contact Details
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-emerald-400 shrink-0" />
                <a href="mailto:support@kajkori.com" className="hover:text-emerald-400 transition">
                  support@kajkori.com
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>+880 1700-000100</span>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Road 11, Banani, Dhaka 1213</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-slate-200 mb-4">
              Terms & Account
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => setShowTerms(true)}
                  className="hover:text-emerald-400 transition flex items-center gap-1.5 cursor-pointer"
                >
                  <FileText className="w-3.5 h-3.5" /> Terms & Conditions
                </button>
              </li>
              <li>
                <Link to="/login" className="hover:text-emerald-400 transition">Login</Link>
              </li>
              <li>
                <Link to="/register" className="hover:text-emerald-400 transition">Signup</Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 pt-8">
          <p className="text-xs text-slate-500">
            &copy; {new Date().getFullYear()} KajKori Freelance Task Marketplace. All rights reserved.
          </p>

          <div className="flex gap-4">
            <a href="https://facebook.com" target="_blank" rel="noreferrer" className="p-2 rounded-lg bg-slate-800 hover:bg-emerald-600 hover:text-white transition duration-200" aria-label="Facebook">
              <Facebook className="w-4 h-4" />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer" className="p-2 rounded-lg bg-slate-800 hover:bg-emerald-600 hover:text-white transition duration-200" aria-label="Twitter">
              <Twitter className="w-4 h-4" />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="p-2 rounded-lg bg-slate-800 hover:bg-emerald-600 hover:text-white transition duration-200" aria-label="LinkedIn">
              <Linkedin className="w-4 h-4" />
            </a>
            <a href="https://github.com/sajidsam/FreelanceMarketplace_Frontend" target="_blank" rel="noreferrer" className="p-2 rounded-lg bg-slate-800 hover:bg-emerald-600 hover:text-white transition duration-200" aria-label="GitHub">
              <Github className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>

      {showTerms && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm">
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 md:p-8 max-w-lg w-full relative shadow-2xl text-slate-700 dark:text-slate-300">
            <button
              type="button"
              onClick={() => setShowTerms(false)}
              className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 absolute top-4 right-4 text-slate-400 cursor-pointer"
              aria-label="Close terms modal"
            >
              <X className="w-5 h-5" />
            </button>
            <h3 className="text-xl font-extrabold text-slate-900 dark:text-white mb-3">
              Terms & Conditions
            </h3>
            <div className="space-y-3 text-xs leading-relaxed">
              <p>
                1. Clients posting tasks on KajKori agree to provide clear deliverables, realistic budgets, and accurate deadlines.
              </p>
              <p>
                2. Freelancers placing bids commit to delivering original work on schedule and communicating promptly within project milestones.
              </p>
              <p>
                3. Account credentials and task postings must follow platform community standards. Disputes may be reviewed by marketplace support.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowTerms(false)}
              className="mt-6 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs cursor-pointer"
            >
              Understood
            </button>
          </div>
        </div>
      )}
    </footer>
  );
};

export default Footer;
