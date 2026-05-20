"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Users,
  TrendingUp,
  Coins,
  Clock,
  ArrowRight,
  Send,
  Mail,
  Zap,
  Shield,
  Globe,
  Sparkles,
  X,
} from "lucide-react";
import StatsCard from "@/components/StatsCard";
import FeatureCard from "@/components/FeatureCard";
import CategoryCard from "@/components/CategoryCard";
import CountdownTimer from "@/components/CountdownTimer";
import styles from "./page.module.css";

export default function Home() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [countdown, setCountdown] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const launchDate = new Date();
    launchDate.setDate(launchDate.getDate() + 30);

    const timer = setInterval(() => {
      const now = new Date().getTime();
      const distance = launchDate.getTime() - now;

      setCountdown({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000),
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email) return;
    
    setSubmitting(true);
    
    try {
      const response = await fetch('/api/waitlist', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: email,
          source: 'landing_page'
        })
      });
      
      if (response.ok) {
        setSubmitted(true);
        setEmail("");
        setTimeout(() => setSubmitted(false), 3000);
      } else {
        throw new Error('Failed to save');
      }
    } catch (error) {
      console.error("Error:", error);
      alert("There was an error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const stats = [
    { value: "50K+", label: "Early Access", icon: Users, change: "Join waitlist" },
    { value: "200+", label: "Writers Ready", icon: TrendingUp, change: "Get ready" },
    { value: "$50K+", label: "Rewards Pool", icon: Coins, change: "For early writers" },
    { value: "24/7", label: "Live Updates", icon: Clock, change: "Always on" },
  ];

  const features = [
    {
      icon: Zap,
      title: "Earn Crypto Rewards",
      description: "Get paid in ETH, USDT, and SIMEX tokens for every article you write.",
      color: "from-yellow-500 to-orange-500",
    },
    {
      icon: Shield,
      title: "Decentralized Platform",
      description: "Community-driven journalism with transparent reward distribution.",
      color: "from-blue-500 to-cyan-500",
    },
    {
      icon: Globe,
      title: "Global Community",
      description: "Join writers and readers from around the world in Web3 space.",
      color: "from-purple-500 to-pink-500",
    },
    {
      icon: Sparkles,
      title: "AI-Powered Insights",
      description: "Get real-time market analysis and trending topics suggestions.",
      color: "from-green-500 to-emerald-500",
    },
  ];

  const categories = [
    { name: "Crypto", icon: "💰", color: "from-yellow-500/20 to-yellow-600/10" },
    { name: "DeFi", icon: "🏦", color: "from-blue-500/20 to-blue-600/10" },
    { name: "Web3", icon: "🌐", color: "from-purple-500/20 to-purple-600/10" },
    { name: "NFT", icon: "🎨", color: "from-pink-500/20 to-pink-600/10" },
    { name: "Startups", icon: "🚀", color: "from-green-500/20 to-green-600/10" },
  ];

  return (
    <main className="min-h-screen bg-black relative overflow-hidden">
      {/* Animated Background */}
      <div className={styles.animatedBg}>
        <div className={styles.radialGradient} />
        <div className={styles.gridPattern} />
        <div className={styles.blobOrange} />
        <div className={styles.blobPurple} />
        <div className={styles.blobCenter} />
      </div>

      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-black/40 backdrop-blur-xl border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="group relative"
            >
              <span className="text-3xl font-bold bg-linear-to-r from-orange-500 via-orange-400 to-orange-500 bg-clip-text text-transparent">
                SIMEX NEWS
              </span>
              <div className="absolute -bottom-2 left-0 right-0 h-px bg-linear-to-r from-transparent via-orange-500 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="flex gap-4"
            >
              <a
                href="#waitlist"
                className="px-4 py-2 text-sm font-medium text-white/80 hover:text-white transition-colors hidden sm:block"
              >
                Join Waitlist
              </a>
              <button className="px-4 py-2 text-sm font-medium bg-linear-to-r from-orange-500 to-orange-600 rounded-full text-white hover:shadow-lg hover:shadow-orange-500/25 transition-all duration-300 hover:scale-105">
                Early Access
              </button>
            </motion.div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-5xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-8 backdrop-blur-sm"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-500 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
              </span>
              <span className="text-sm text-gray-300">Launching Soon</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6"
            >
              <span className="bg-linear-to-r from-white via-orange-200 to-white bg-clip-text text-transparent">
                Where Crypto Meets
              </span>
              <br />
              <span className={styles.gradientText}>Journalism</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-lg md:text-xl text-gray-400 mb-10 max-w-2xl mx-auto leading-relaxed"
            >
              The future of crypto journalism is almost here. Join the waitlist to earn crypto rewards,
              write articles, and be part of a global community of Web3 writers.
            </motion.p>

            <CountdownTimer countdown={countdown} />

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <a
                href="#waitlist"
                className="group relative px-8 py-4 text-lg font-semibold bg-linear-to-r from-orange-500 to-orange-600 rounded-full text-white hover:shadow-lg hover:shadow-orange-500/50 transition-all duration-300 overflow-hidden inline-flex items-center gap-2"
              >
                <span className="relative z-10">Join Waitlist</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                <span className="absolute inset-0 bg-linear-to-r from-white/20 to-transparent -translate-x-full group-hover:translate-x-0 transition-transform duration-500" />
              </a>
              <button className="px-8 py-4 text-lg font-semibold rounded-full border border-white/20 text-white hover:bg-white/5 hover:border-orange-500/50 transition-all duration-300">
                Learn More
              </button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mt-16 pt-10 border-t border-white/10"
            >
              {stats.map((stat, index) => (
                <StatsCard key={index} stat={stat} index={index} />
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="relative py-20">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Why Join <span className={styles.gradientText}>SIMEX NEWS</span>?
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Experience the next generation of crypto journalism with rewards, community, and innovation.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <FeatureCard key={index} feature={feature} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="relative py-20">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Explore <span className={styles.gradientText}>Categories</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              From crypto to NFTs, we cover everything in the Web3 space.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {categories.map((category, index) => (
              <CategoryCard key={category.name} category={category} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Waitlist Section */}
      <section id="waitlist" className="relative py-20">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto"
          >
            <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8 md:p-12 text-center">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Get <span className={styles.gradientText}>Early Access</span>
              </h2>
              <p className="text-gray-400 mb-8">
                Be the first to know when we launch. Join our waitlist and get exclusive rewards!
              </p>

              <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                <div className="flex-1">
                  <input
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-3 bg-black/40 backdrop-blur-sm border border-white/10 rounded-xl text-white placeholder:text-gray-500 focus:border-orange-500/50 focus:ring-2 focus:ring-orange-500/20 transition-all outline-none"
                    required
                    disabled={submitting}
                  />
                </div>
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-6 py-3 bg-linear-to-r from-orange-500 to-orange-600 rounded-xl text-white font-semibold hover:shadow-lg hover:shadow-orange-500/25 transition-all duration-300 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {submitting ? "Joining..." : "Join Waitlist"}
                </button>
              </form>

              {submitted && (
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-green-500 mt-4"
                >
                  Thanks for joining! We will notify you at launch.
                </motion.p>
              )}

              <p className="text-xs text-gray-500 mt-6">
                No spam, just launch updates and exclusive rewards.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative border-t border-white/10 py-12 mt-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-2xl font-bold gradient-text mb-4">SIMEX NEWS</h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                The future of crypto journalism. Decentralized, rewarding, and community-driven.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-white">Quick Links</h4>
              <ul className="space-y-2 text-sm text-gray-500">
                <li><a href="#" className="hover:text-orange-500 transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-orange-500 transition-colors">Write for Us</a></li>
                <li><a href="#" className="hover:text-orange-500 transition-colors">Categories</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-white">Rewards</h4>
              <ul className="space-y-2 text-sm text-gray-500">
                <li>ETH Rewards</li>
                <li>USDT Payouts</li>
                <li>SIMEX Tokens</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-white">Connect</h4>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-orange-500/20 hover:text-orange-500 transition-all">
                  <X className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-orange-500/20 hover:text-orange-500 transition-all">
                  <Send className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-orange-500/20 hover:text-orange-500 transition-all">
                  <Mail className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>
          <div className="text-center text-gray-600 text-sm pt-8 mt-8 border-t border-white/10">
            © 2024 SIMEX NEWS. All rights reserved. Coming Soon.
          </div>
        </div>
      </footer>
    </main>
  );
}