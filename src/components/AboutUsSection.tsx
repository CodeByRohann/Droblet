// Author: Rohan
"use client"

import type React from "react"
import { useState, useEffect, useRef } from "react"
import {
  Brain,
  Layers,
  ShieldCheck,
  CheckCircle,
  Sparkles,
  ArrowRight,
  Zap,
  FileText,
  Building2,
  Globe,
  Database
} from "lucide-react"
import { motion, useScroll, useTransform, useInView, useSpring } from "framer-motion"
import Link from "next/link"

export default function AboutUsSection() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLDivElement>(null)
  const statsRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sectionRef, { once: false, amount: 0.1 })
  const isStatsInView = useInView(statsRef, { once: false, amount: 0.3 })

  // Parallax effect for decorative elements
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  })

  const y1 = useTransform(scrollYProgress, [0, 1], [0, -50])
  const y2 = useTransform(scrollYProgress, [0, 1], [0, 50])
  const rotate1 = useTransform(scrollYProgress, [0, 1], [0, 20])
  const rotate2 = useTransform(scrollYProgress, [0, 1], [0, -20])

  useEffect(() => {
    setIsVisible(true)
  }, [])

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  }

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  }

  const services = [
    {
      icon: <Brain className="w-6 h-6" />,
      secondaryIcon: <Sparkles className="w-4 h-4 absolute -top-1 -right-1 text-white/40" />,
      title: "AI-Powered Accuracy",
      description:
        "Intelligent document processing, HS code classification, and explainable compliance decisions — our AI delivers accuracy that manual processes simply can't match.",
      position: "left",
    },
    {
      icon: <Layers className="w-6 h-6" />,
      secondaryIcon: <Database className="w-4 h-4 absolute -top-1 -right-1 text-white/40" />,
      title: "Unified Platform",
      description:
        "Replace spreadsheets and disconnected systems with one connected workspace — a single source of truth for customs declarations, classifications, documents, and compliance checks.",
      position: "right",
    },
    {
      icon: <ShieldCheck className="w-6 h-6" />,
      secondaryIcon: <CheckCircle className="w-4 h-4 absolute -top-1 -right-1 text-white/40" />,
      title: "Enterprise-Grade Trust",
      description:
        "GDPR-compliant, explainable AI, human approvals, and full audit trails. Droblet is built for enterprises that cannot afford compliance gaps — with the security and transparency they demand.",
      position: "left",
    },
    {
      icon: <Globe className="w-6 h-6" />,
      secondaryIcon: <Sparkles className="w-4 h-4 absolute -top-1 -right-1 text-white/40" />,
      title: "Seamless Global Trade",
      description:
        "We envision a world where trade flows seamlessly across borders, powered by AI that ensures compliance, safety, and sustainability from customs filings to ESG reporting.",
      position: "right",
    },
  ]

  const stats = [
    { icon: <FileText />, value: 500, label: "Declarations Daily", suffix: "K+" },
    { icon: <Building2 />, value: 200, label: "Enterprise Clients", suffix: "+" },
    { icon: <Globe />, value: 100, label: "Countries Covered", suffix: "+" },
    { icon: <ShieldCheck />, value: 99, label: "Classification Accuracy", suffix: "%" },
  ]

  return (
    <section
      id="about-section"
      ref={sectionRef}
      className="w-full py-32 px-4 bg-[#000820] text-white overflow-hidden relative"
    >
      {/* Decorative background elements */}
      <motion.div
        className="absolute top-20 left-10 w-64 h-64 rounded-full bg-[#FF1500]/10 blur-3xl"
        style={{ y: y1, rotate: rotate1 }}
      />
      <motion.div
        className="absolute bottom-20 right-10 w-80 h-80 rounded-full bg-blue-500/10 blur-3xl"
        style={{ y: y2, rotate: rotate2 }}
      />
      <motion.div
        className="absolute top-1/2 left-1/4 w-4 h-4 rounded-full bg-[#FF1500]/40"
        animate={{
          y: [0, -15, 0],
          opacity: [0.5, 1, 0.5],
        }}
        transition={{
          duration: 3,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
        }}
      />
      <motion.div
        className="absolute bottom-1/3 right-1/4 w-6 h-6 rounded-full bg-blue-500/40"
        animate={{
          y: [0, 20, 0],
          opacity: [0.5, 1, 0.5],
        }}
        transition={{
          duration: 4,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
          delay: 1,
        }}
      />

      <motion.div
        className="container mx-auto max-w-[1200px] relative z-10"
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        variants={containerVariants}
      >
        <motion.div className="flex flex-col items-center mb-6" variants={itemVariants}>
          <motion.span
            className="text-[#FF1500] font-bold tracking-[0.2em] text-sm uppercase mb-3 flex items-center gap-2"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Zap className="w-4 h-4" />
            Our Story
          </motion.span>
          <h2 className="text-4xl md:text-5xl lg:text-7xl font-display font-black text-center uppercase tracking-tighter leading-[0.9] mb-6">
            Redefining the <br /> <span className="text-[#FF1500]">Future</span>
          </h2>
          <motion.div
            className="w-24 h-1 bg-[#FF1500]"
            initial={{ width: 0 }}
            animate={{ width: 96 }}
            transition={{ duration: 1, delay: 0.5 }}
          ></motion.div>
        </motion.div>

        <motion.p className="text-center max-w-3xl mx-auto mb-20 text-white/70 text-lg md:text-xl font-medium" variants={itemVariants}>
          At Droblet AI, our intelligent platform empowers businesses to simplify cross‑border trade, reduce risk, and stay compliant with ever‑changing global regulations. We believe businesses should focus on growth, not paperwork.
        </motion.p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative items-center">
          {/* Left Column */}
          <div className="space-y-16">
            {services
              .filter((service) => service.position === "left")
              .map((service, index) => (
                <ServiceItem
                  key={`left-${index}`}
                  icon={service.icon}
                  secondaryIcon={service.secondaryIcon}
                  title={service.title}
                  description={service.description}
                  variants={itemVariants}
                  delay={index * 0.2}
                  direction="left"
                />
              ))}
          </div>

          {/* Center Image */}
          <div className="flex justify-center items-center order-first md:order-none mb-12 md:mb-0">
            <motion.div className="relative w-full max-w-sm" variants={itemVariants}>
              <motion.div
                className="rounded-2xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.5)] border border-white/10"
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                whileHover={{ scale: 1.02, transition: { duration: 0.3 } }}
              >
                <img
                  src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=800"
                  alt="Maritime Operations"
                  className="w-full h-full object-cover"
                />
                <motion.div
                  className="absolute inset-0 bg-gradient-to-t from-[#000820]/90 to-transparent flex items-end justify-center p-6"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.9 }}
                >
                  <Link href="/contact">
                     <motion.button
                       className="bg-[#FF1500] text-white px-6 py-3 rounded-full flex items-center gap-3 text-sm font-bold tracking-widest uppercase hover:bg-white hover:text-[#000820] transition-colors duration-300"
                       whileHover={{ scale: 1.05 }}
                       whileTap={{ scale: 0.95 }}
                     >
                       Partner With Us <ArrowRight className="w-4 h-4" />
                     </motion.button>
                  </Link>
                </motion.div>
              </motion.div>
              <motion.div
                className="absolute inset-0 border border-white/20 rounded-2xl -m-4 z-[-1]"
                initial={{ opacity: 0, scale: 1.1 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.6 }}
              ></motion.div>

              {/* Floating accent elements */}
              <motion.div
                className="absolute -top-6 -right-10 w-20 h-20 rounded-full bg-[#FF1500]/20 blur-xl"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.9 }}
                style={{ y: y1 }}
              ></motion.div>
              <motion.div
                className="absolute -bottom-8 -left-12 w-24 h-24 rounded-full bg-blue-500/20 blur-xl"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 1.1 }}
                style={{ y: y2 }}
              ></motion.div>
            </motion.div>
          </div>

          {/* Right Column */}
          <div className="space-y-16">
            {services
              .filter((service) => service.position === "right")
              .map((service, index) => (
                <ServiceItem
                  key={`right-${index}`}
                  icon={service.icon}
                  secondaryIcon={service.secondaryIcon}
                  title={service.title}
                  description={service.description}
                  variants={itemVariants}
                  delay={index * 0.2}
                  direction="right"
                />
              ))}
          </div>
        </div>

        {/* Stats Section */}
        <motion.div
          ref={statsRef}
          className="mt-32 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
          initial="hidden"
          animate={isStatsInView ? "visible" : "hidden"}
          variants={containerVariants}
        >
          {stats.map((stat, index) => (
            <StatCounter
              key={index}
              icon={stat.icon}
              value={stat.value}
              label={stat.label}
              suffix={stat.suffix}
              delay={index * 0.1}
            />
          ))}
        </motion.div>

        {/* CTA Section */}
        <motion.div
          className="mt-24 bg-white/5 border border-white/10 text-white p-10 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-8 backdrop-blur-md"
          initial={{ opacity: 0, y: 30 }}
          animate={isStatsInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <div className="flex-1">
            <h3 className="text-3xl font-display font-black uppercase tracking-tight mb-3">Ready to simplify customs?</h3>
            <p className="text-white/60 font-medium">Forward-focused businesses are already transforming their operations with Droblet.ai. Partner with us to stay compliant.</p>
          </div>
          <Link href="/contact">
             <motion.button
               className="bg-[#FF1500] hover:bg-white text-white hover:text-[#000820] px-8 py-4 rounded-full flex items-center gap-3 font-bold uppercase tracking-widest text-sm transition-colors duration-300 transform-gpu"
               whileHover={{ scale: 1.05 }}
               whileTap={{ scale: 0.95 }}
             >
               Get Started <ArrowRight className="w-4 h-4" />
             </motion.button>
          </Link>
        </motion.div>
      </motion.div>
    </section>
  )
}

interface ServiceItemProps {
  icon: React.ReactNode
  secondaryIcon?: React.ReactNode
  title: string
  description: string
  variants: {
    hidden: { opacity: number; y?: number }
    visible: { opacity: number; y?: number; transition: { duration: number; ease: string } }
  }
  delay: number
  direction: "left" | "right"
}

function ServiceItem({ icon, secondaryIcon, title, description, variants, delay, direction }: ServiceItemProps) {
  return (
    <motion.div
      className="flex flex-col group cursor-default"
      variants={variants}
      transition={{ delay }}
      whileHover={{ y: -5, transition: { duration: 0.3 } }}
    >
      <motion.div
        className="flex items-center gap-4 mb-4"
        initial={{ x: direction === "left" ? -20 : 20, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.6, delay: delay + 0.2 }}
      >
        <motion.div
          className="text-[#FF1500] bg-white/5 border border-white/10 p-4 rounded-xl transition-colors duration-300 group-hover:bg-[#FF1500]/20 group-hover:border-[#FF1500]/30 relative"
          whileHover={{ rotate: [0, -10, 10, -5, 0], transition: { duration: 0.5 } }}
        >
          {icon}
          {secondaryIcon}
        </motion.div>
        <h3 className="text-xl md:text-2xl font-display font-bold text-white group-hover:text-[#FF1500] transition-colors duration-300 uppercase tracking-tight">
          {title}
        </h3>
      </motion.div>
      <motion.p
        className="text-sm md:text-base text-white/50 font-medium leading-relaxed md:pl-[4.5rem]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: delay + 0.4 }}
      >
        {description}
      </motion.p>
    </motion.div>
  )
}

interface StatCounterProps {
  icon: React.ReactNode
  value: number
  label: string
  suffix: string
  delay: number
}

function StatCounter({ icon, value, label, suffix, delay }: StatCounterProps) {
  const countRef = useRef(null)
  const isInView = useInView(countRef, { once: false })
  const [hasAnimated, setHasAnimated] = useState(false)

  const springValue = useSpring(0, {
    stiffness: 50,
    damping: 10,
  })

  useEffect(() => {
    if (isInView && !hasAnimated) {
      springValue.set(value)
      setHasAnimated(true)
    } else if (!isInView && hasAnimated) {
      springValue.set(0)
      setHasAnimated(false)
    }
  }, [isInView, value, springValue, hasAnimated])

  const displayValue = useTransform(springValue, (latest) => Math.floor(latest))

  return (
    <motion.div
      className="bg-white/5 border border-white/10 backdrop-blur-md p-8 rounded-2xl flex flex-col items-center text-center group hover:bg-[#FF1500] transition-colors duration-500"
      variants={{
        hidden: { opacity: 0, y: 20 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.6, delay },
        },
      }}
      whileHover={{ y: -10, transition: { duration: 0.3 } }}
    >
      <motion.div
        className="w-16 h-16 rounded-full bg-black/20 flex items-center justify-center mb-6 text-white group-hover:bg-white/20 transition-colors duration-300"
        whileHover={{ rotate: 360, transition: { duration: 0.8 } }}
      >
        {icon}
      </motion.div>
      <motion.div ref={countRef} className="text-4xl md:text-5xl font-display font-black text-white flex items-center">
        <motion.span>{displayValue}</motion.span>
        <span>{suffix}</span>
      </motion.div>
      <p className="text-white/60 font-medium text-sm md:text-base mt-2 group-hover:text-white/90">{label}</p>
      <motion.div className="w-12 h-1 bg-[#FF1500] group-hover:bg-white mt-4 transition-colors duration-300" />
    </motion.div>
  )
}
