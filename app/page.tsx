"use client";
import { Header } from "@/components/header"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import Image from "next/image"
import { motion } from "framer-motion"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section - Dark teal gradient background */}
      <section className="relative overflow-hidden pt-16 container mx-auto">
        <div className="px-4 py-8">
          <motion.div 
            className="relative h-[600px] flex items-end justify-start p-8 md:p-12 rounded-xl overflow-hidden bg-cover bg-center"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            style={{ backgroundImage: "linear-gradient(rgba(0, 0, 0, 0.2) 0%, rgba(0, 0, 0, 0.6) 100%), url('/hero-bg.png')" }}
          >
            <div className="">
              <motion.h1 
                className="mb-6 text-4xl font-bold tracking-tight text-white text-balance sm:text-5xl lg:text-6xl"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
              >
              Secure your Bitcoin with Guardian Wallet
              </motion.h1>

              <motion.p 
                className="mb-8 text-base text-white/90 text-balance sm:text-lg"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
              >
              The most secure and user-friendly Bitcoin wallet, designed for peace of mind. Protect your assets with advanced security features, social recovery, and inheritance protection.
              </motion.p>

              <motion.div 
                className="flex flex-col items-start justify-start gap-3 sm:flex-row"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
              >
                <Button size="lg" className="h-11 bg-primary px-7 text-sm font-semibold hover:bg-primary/90" asChild>
                <Link href="/dashboard">Download</Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                  className="h-11 px-7 text-sm font-semibold bg-white/10 text-white border-none hover:bg-white/20"
                asChild
              >
                <Link href="#how-it-works">Learn More</Link>
              </Button>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Key Features Section */}
      <section id="features" className="py-20 bg-background container mx-auto">
        <div className="mx-auto px-4">
          <motion.div 
            className="mb-14 text-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Key Features
            </h2>
          </motion.div>

          <div className="grid gap-6 md:grid-cols-3 mx-auto">
            <motion.div 
              className="group"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
            >
              <motion.div 
                className="mb-4 h-56 w-full bg-gradient-to-br from-teal-700 to-teal-500 rounded-xl overflow-hidden shadow-lg"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
              ></motion.div>
              <h3 className="mb-2 text-lg font-bold text-white">Unparalleled Security</h3>
              <p className="text-sm text-white/70">
                Multi-signature security with customizable guardian settings.
              </p>
            </motion.div>

            <motion.div 
              className="group"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
            >
              <motion.div 
                className="mb-4 h-56 w-full bg-gradient-to-br from-slate-700 via-slate-600 to-cyan-600 rounded-xl overflow-hidden shadow-lg"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
              ></motion.div>
              <h3 className="mb-2 text-lg font-bold text-white">Social Recovery</h3>
              <p className="text-sm text-white/70">
                Recover your wallet with the help of trusted friends or family.
              </p>
            </motion.div>

            <motion.div 
              className="group"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
            >
              <motion.div 
                className="mb-4 h-56 w-full bg-gradient-to-br from-slate-800 via-slate-700 to-cyan-700 rounded-xl overflow-hidden shadow-lg"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
              ></motion.div>
              <h3 className="mb-2 text-lg font-bold text-white">Inheritance Protection</h3>
              <p className="text-sm text-white/70">
                Ensure your Bitcoin is passed on to your loved ones securely.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-20 bg-background container mx-auto">
        <div className="mx-auto px-4">
          <motion.div 
            className="mb-14 text-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">How It Works</h2>
          </motion.div>

          <div className="">
            <div className="grid gap-8 md:grid-cols-3 relative">
              {/* Connecting line for desktop */}
              <motion.div 
                className="hidden md:block absolute top-8 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-600 via-blue-500 to-blue-600" 
                style={{ width: 'calc(100% - 8rem)', left: '4rem' }}
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                transition={{ duration: 1, delay: 0.5 }}
                viewport={{ once: true }}
              ></motion.div>
              
              <motion.div 
                className="text-center relative z-10"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                viewport={{ once: true }}
              >
                <motion.div 
                  className="mb-6 flex justify-center"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-blue-600 text-xl font-bold text-white shadow-lg">
                  1
                </div>
                </motion.div>
                <h3 className="mb-3 text-lg font-bold text-white">Download the App</h3>
                <p className="text-sm text-white/70">
                Get started by downloading the Guardian Wallet app on your device.
              </p>
              </motion.div>

              <motion.div 
                className="text-center relative z-10"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
              >
                <motion.div 
                  className="mb-6 flex justify-center"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-blue-600 text-xl font-bold text-white shadow-lg">
                  2
                </div>
                </motion.div>
                <h3 className="mb-3 text-lg font-bold text-white">Set Up Your Wallet</h3>
                <p className="text-sm text-white/70">
                Follow the simple steps to create and configure your wallet.
              </p>
              </motion.div>

              <motion.div 
                className="text-center relative z-10"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                viewport={{ once: true }}
              >
                <motion.div 
                  className="mb-6 flex justify-center"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-blue-600 text-xl font-bold text-white shadow-lg">
                  3
                </div>
                </motion.div>
                <h3 className="mb-3 text-lg font-bold text-white">Secure Your Bitcoin</h3>
                <p className="text-sm text-white/70">
                Choose your security settings and add guardians for recovery.
              </p>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Guardian Wallet Section */}
      <section className="py-20 bg-background container mx-auto">
        <div className="mx-auto px-4">
          <div className="">
            <div className="grid gap-12 md:grid-cols-2 items-center">
              <motion.div 
                className="relative"
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
              >
                <motion.div 
                  className="aspect-[4/5] max-w-sm mx-auto bg-gradient-to-b from-orange-200 via-peach-200 to-orange-100 rounded-2xl overflow-hidden shadow-xl"
                  whileHover={{ scale: 1.05, rotateY: 5 }}
                  transition={{ duration: 0.3 }}
                >
                  <Image 
                    src="/placeholder-user.png" 
                    alt="Guardian Wallet Demo" 
                    width={400} 
                    height={500}
                    className="w-full h-full object-cover"
                  />
                </motion.div>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                viewport={{ once: true }}
              >
                <h2 className="mb-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                  Experience Guardian Wallet
                </h2>
                <p className="mb-6 text-base text-white/70">
                  Watch a quick demo to see how Guardian Wallet works and its key features.
                </p>
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Button size="lg" className="h-11 bg-blue-600 px-7 text-sm font-semibold hover:bg-blue-700" asChild>
                    <Link href="#demo">Watch Demo</Link>
                  </Button>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Trusted by Users Section (Testimonials) */}
      <section id="testimonials" className="py-20 bg-background container mx-auto">
        <div className="mx-auto px-4">
          <motion.div 
            className="mb-14 text-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Trusted by Users
            </h2>
          </motion.div>

          <div className="grid gap-6 md:grid-cols-3 mx-auto">
            <motion.div 
              className="bg-card border border-border/50 rounded-xl p-6 shadow-sm"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5, scale: 1.02 }}
            >
              <div className="flex items-center gap-3 mb-3">
                <motion.div 
                  className="h-10 w-10 rounded-full bg-gray-500 flex items-center justify-center flex-shrink-0"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.2 }}
                >
                  <span className="text-white font-bold text-sm">EC</span>
                </motion.div>
                <div>
                  <p className="font-semibold text-white text-sm">Ethan Carter</p>
                  <p className="text-xs text-white/50">2022-08-15</p>
                </div>
              </div>
              <motion.div 
                className="flex mb-3"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                viewport={{ once: true }}
              >
                <span className="text-yellow-500 text-base">★★★★★</span>
              </motion.div>
              <p className="text-sm text-white/70 leading-relaxed">
                Guardian Wallet has given me peace of mind knowing my Bitcoin is secure and can be recovered if needed. The social recovery feature is a game-changer.
              </p>
            </motion.div>

            <motion.div 
              className="bg-card border border-border/50 rounded-xl p-6 shadow-sm"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              whileHover={{ y: -5, scale: 1.02 }}
            >
              <div className="flex items-center gap-3 mb-3">
                <motion.div 
                  className="h-10 w-10 rounded-full bg-gray-500 flex items-center justify-center flex-shrink-0"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.2 }}
                >
                  <span className="text-white font-bold text-sm">OB</span>
                </motion.div>
                <div>
                  <p className="font-semibold text-white text-sm">Olivia Bennett</p>
                  <p className="text-xs text-white/50">2023-10-20</p>
                </div>
              </div>
              <motion.div 
                className="flex mb-3"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                viewport={{ once: true }}
              >
                <span className="text-yellow-500 text-base">★★★★★</span>
              </motion.div>
              <p className="text-sm text-white/70 leading-relaxed">
                I love the user-friendly interface and the added security of the Guardian Wallet. Setting up guardians was easy, and I feel much safer with my Bitcoin now.
              </p>
            </motion.div>

            <motion.div 
              className="bg-card border border-border/50 rounded-xl p-6 shadow-sm"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
              whileHover={{ y: -5, scale: 1.02 }}
            >
              <div className="flex items-center gap-3 mb-3">
                <motion.div 
                  className="h-10 w-10 rounded-full bg-gray-500 flex items-center justify-center flex-shrink-0"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.2 }}
                >
                  <span className="text-white font-bold text-sm">NT</span>
                </motion.div>
                <div>
                  <p className="font-semibold text-white text-sm">Noah Thompson</p>
                  <p className="text-xs text-white/50">2023-11-25</p>
                </div>
              </div>
              <motion.div 
                className="flex mb-3"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                viewport={{ once: true }}
              >
                <span className="text-yellow-500 text-base">★★★★★</span>
              </motion.div>
              <p className="text-sm text-white/70 leading-relaxed">
                The inheritance protection feature is a huge relief. I can rest assured that my assets will be passed on to my family without any hassle.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <motion.footer 
        className="border-t border-border/40 py-8 bg-background container mx-auto"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <div className="mx-auto px-4">
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
            <motion.p 
              className="text-xs text-white/50"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
            >
              © 2025 Guardian Wallet. All rights reserved.
            </motion.p>
            <motion.div 
              className="flex items-center gap-6 text-xs text-white/50"
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link href="#" className="hover:text-white/70 transition-colors">
                  Privacy Policy
                </Link>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link href="#" className="hover:text-white/70 transition-colors">
                  Terms of Service
                </Link>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link href="#" className="hover:text-white/70 transition-colors">
                  Support
                </Link>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </motion.footer>
    </div>
  )
}
