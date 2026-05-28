// StilloLanding.jsx
// Converted from Framer component to standard React
// Requires: framer-motion  →  npm install framer-motion

import { useEffect, useState, useRef, startTransition } from "react"
import { motion, useInView } from "framer-motion"

// ─── Default theme values (edit freely) ────────────────────────────────────
const DEFAULTS = {
  backgroundColor: "#111111",
  accentColor: "#c8f060",
  textColor: "#f0ede8",
  showSocialShare: true,
}

export default function StilloLanding(props) {
  const {
    backgroundColor = DEFAULTS.backgroundColor,
    accentColor = DEFAULTS.accentColor,
    textColor = DEFAULTS.textColor,
    showSocialShare = DEFAULTS.showSocialShare,
  } = props

  const containerRef = useRef(null)

  const [showSpeechBubble, setShowSpeechBubble] = useState(false)
  const [speechText, setSpeechText] = useState("")
  const [showTypingIndicator, setShowTypingIndicator] = useState(false)
  const fullSpeech =
    "Hi there! *wiggles* I'm Alexa, and I am a Stillo! Just like a dog or a cat, I'm a companion pet—except I live right here on your desk as an anchor for your physical world. I might look still, but when you open our companion app, we can talk, track your daily moods, build healthy habits, and grow together! Pretty cool for a rock, right? Do you want to see how my app works?"

  const [isBlinking, setIsBlinking] = useState(false)
  const [floatOffset, setFloatOffset] = useState(0)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [eyePosition, setEyePosition] = useState({ x: 0, y: 0 })

  // Typing animation
  useEffect(() => {
    const typingTimer = setTimeout(() => {
      startTransition(() => setShowTypingIndicator(true))
    }, 800)

    const bubbleTimer = setTimeout(() => {
      startTransition(() => {
        setShowTypingIndicator(false)
        setShowSpeechBubble(true)
      })
    }, 2000)

    const typingDelay = (30000 - 2000) / fullSpeech.length
    let currentIndex = 0
    const typingInterval = setInterval(() => {
      if (currentIndex <= fullSpeech.length) {
        startTransition(() => setSpeechText(fullSpeech.slice(0, currentIndex)))
        currentIndex++
      } else {
        clearInterval(typingInterval)
      }
    }, typingDelay)

    return () => {
      clearTimeout(typingTimer)
      clearTimeout(bubbleTimer)
      clearInterval(typingInterval)
    }
  }, [])

  // Blinking
  useEffect(() => {
    const blinkInterval = setInterval(() => {
      startTransition(() => setIsBlinking(true))
      setTimeout(() => startTransition(() => setIsBlinking(false)), 150)
    }, 3500 + Math.random() * 2000)
    return () => clearInterval(blinkInterval)
  }, [])

  // Floating
  useEffect(() => {
    let animationFrame
    const startTime = Date.now()
    const animate = () => {
      const elapsed = Date.now() - startTime
      const offset = Math.sin(elapsed / 2000) * 6
      setFloatOffset(offset)
      animationFrame = requestAnimationFrame(animate)
    }
    animationFrame = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(animationFrame)
  }, [])

  // Mouse cursor tracking
  useEffect(() => {
    const handleMouseMove = (e) => setMousePosition({ x: e.clientX, y: e.clientY })
    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [])

  // Eye follow
  useEffect(() => {
    if (!containerRef.current) return
    const heroSection = containerRef.current.querySelector("#hero-section")
    if (!heroSection) return
    const rect = heroSection.getBoundingClientRect()
    const centerX = rect.left + rect.width / 2
    const centerY = rect.top + rect.height / 2
    const deltaX = mousePosition.x - centerX
    const deltaY = mousePosition.y - centerY
    const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY)
    const maxDistance = 8
    const normalizedX = (deltaX / distance) * Math.min(distance / 50, maxDistance)
    const normalizedY = (deltaY / distance) * Math.min(distance / 50, maxDistance)
    setEyePosition({ x: normalizedX || 0, y: normalizedY || 0 })
  }, [mousePosition])

  const [copied, setCopied] = useState(false)
  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href)
    startTransition(() => setCopied(true))
    setTimeout(() => startTransition(() => setCopied(false)), 2000)
  }
  const handleShare = (platform) => {
    const url = encodeURIComponent(window.location.href)
    const text = encodeURIComponent("Check out Stillo - Your AI-powered pet rock companion")
    const shareUrls = {
      twitter: `https://twitter.com/intent/tweet?text=${text}&url=${url}`,
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${url}`,
      linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${url}`,
    }
    window.open(shareUrls[platform], "_blank", "width=600,height=400")
  }

  const sharedProps = { accentColor, textColor }

  return (
    <div
      ref={containerRef}
      style={{
        width: "100%",
        minHeight: "100vh",
        backgroundColor,
        color: textColor,
        overflowX: "hidden",
        fontFamily: "'Georgia', serif",
      }}
    >
      <style>{`
        @keyframes bounce {
          0%, 60%, 100% { transform: translateY(0); }
          30% { transform: translateY(-10px); }
        }
        @keyframes blink {
          0%, 49% { opacity: 1; }
          50%, 100% { opacity: 0; }
        }
        * { box-sizing: border-box; margin: 0; padding: 0; }
        a { text-decoration: none; }
      `}</style>

      {/* ── Header ── */}
      <header style={{
        position: "fixed", top: 0, left: 0, right: 0,
        padding: "20px 60px",
        display: "flex", justifyContent: "space-between", alignItems: "center",
        zIndex: 100,
        backgroundColor: `${backgroundColor}f5`,
        backdropFilter: "blur(20px)",
        borderBottom: "1px solid rgba(255,255,255,0.06)",
      }}>
        <div style={{ fontSize: "22px", fontWeight: 400, letterSpacing: "0.02em" }}>
          stillo.
        </div>
        <nav style={{ display: "flex", gap: "40px", alignItems: "center" }}>
          {["About", "The App", "Adopt"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase().replace(" ", "-")}`}
              style={{ fontSize: "14px", color: textColor, opacity: 0.6, transition: "opacity 0.3s", fontWeight: 400 }}
              onMouseEnter={(e) => (e.currentTarget.style.opacity = "1")}
              onMouseLeave={(e) => (e.currentTarget.style.opacity = "0.6")}
            >{item}</a>
          ))}
          <button style={{
            fontSize: "14px", padding: "10px 24px",
            backgroundColor: accentColor, color: "#1a1a1a",
            border: "none", borderRadius: "100px", cursor: "pointer",
            fontWeight: 700, transition: "transform 0.2s",
          }}
            onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
            onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
          >
            Get Your Stillo
          </button>

          {showSocialShare && (
            <div style={{
              display: "flex", gap: "12px", alignItems: "center",
              marginLeft: "20px", paddingLeft: "20px",
              borderLeft: "1px solid rgba(255,255,255,0.1)",
            }}>
              {["twitter", "facebook", "linkedin"].map((p) => (
                <SocialButton key={p} icon={p} onClick={() => handleShare(p)} accentColor={accentColor} />
              ))}
              <SocialButton icon="link" onClick={handleCopyLink} accentColor={accentColor} copied={copied} />
            </div>
          )}
        </nav>
      </header>

      {/* ── Hero ── */}
      <section id="hero-section" style={{
        minHeight: "100vh",
        display: "grid", gridTemplateColumns: "1fr 1fr",
        alignItems: "center",
        padding: "120px 60px 60px",
        gap: "80px",
      }}>
        {/* Rock Character */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", position: "relative" }}>
          <div style={{ width: "420px", height: "420px", position: "relative", transform: `translateY(${floatOffset}px)`, transition: "transform 0.1s ease-out" }}>
            <div style={{
              position: "absolute", top: "50%", left: "50%",
              transform: "translate(-50%,-50%)",
              width: "500px", height: "500px",
              background: `radial-gradient(circle, ${accentColor}15 0%, transparent 70%)`,
              borderRadius: "50%", filter: "blur(60px)", zIndex: -1,
            }} />
            <RockBody accentColor={accentColor} isBlinking={isBlinking} eyePosition={eyePosition} size={420} />
          </div>
        </div>

        {/* Speech Bubble */}
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", gap: "32px" }}>
          {showTypingIndicator && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
              style={{
                display: "inline-flex", alignItems: "center", gap: "8px",
                padding: "16px 24px",
                backgroundColor: "rgba(255,255,255,0.08)",
                borderRadius: "20px", width: "fit-content", backdropFilter: "blur(10px)",
              }}
            >
              {[0, 0.2, 0.4].map((delay, i) => (
                <div key={i} style={{
                  width: "8px", height: "8px",
                  backgroundColor: accentColor, borderRadius: "50%",
                  animation: `bounce 1.4s infinite ease-in-out ${delay}s`,
                }} />
              ))}
            </motion.div>
          )}

          {showSpeechBubble && (
            <motion.div
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              style={{
                backgroundColor: "rgba(255,255,255,0.06)",
                padding: "32px 36px", borderRadius: "28px",
                border: "1px solid rgba(255,255,255,0.1)",
                backdropFilter: "blur(20px)",
                boxShadow: "0 20px 60px rgba(0,0,0,0.3)",
              }}
            >
              <p style={{ fontSize: "18px", lineHeight: "1.7", color: textColor, fontWeight: 400, fontFamily: "inherit" }}>
                {speechText}
                {speechText.length < fullSpeech.length && (
                  <span style={{
                    display: "inline-block", width: "2px", height: "1.2em",
                    backgroundColor: accentColor, marginLeft: "2px",
                    animation: "blink 1s infinite",
                  }} />
                )}
              </p>
            </motion.div>
          )}
        </div>
      </section>

      {/* ── Ecosystem ── */}
      <EcosystemSection {...sharedProps} />

      {/* ── Features ── */}
      <FeaturesSection {...sharedProps} />

      {/* ── CTA ── */}
      <CTASection {...sharedProps} showSocialShare={showSocialShare} />
    </div>
  )
}

// ─── Rock Body ───────────────────────────────────────────────────────────────
function RockBody({ isBlinking, eyePosition, size = 420 }) {
  return (
    <div style={{
      width: size, height: size,
      background: `
        radial-gradient(circle at 12% 18%, #1a1a1a 0%, transparent 0.5%),
        radial-gradient(circle at 22% 25%, #252525 0%, transparent 0.6%),
        radial-gradient(circle at 32% 28%, #2d2d2d 0%, transparent 0.9%),
        radial-gradient(circle at 48% 22%, #222222 0%, transparent 0.7%),
        radial-gradient(circle at 62% 15%, #303030 0%, transparent 0.9%),
        radial-gradient(circle at 78% 32%, #1f1f1f 0%, transparent 0.6%),
        radial-gradient(circle at 85% 28%, #222222 0%, transparent 0.7%),
        radial-gradient(circle at 42% 45%, #1f1f1f 0%, transparent 0.6%),
        radial-gradient(circle at 62% 52%, #2a2a2a 0%, transparent 0.8%),
        radial-gradient(circle at 82% 48%, #2d2d2d 0%, transparent 0.8%),
        radial-gradient(circle at 38% 82%, #1a1a1a 0%, transparent 0.6%),
        radial-gradient(circle at 65% 72%, #1f1f1f 0%, transparent 0.6%),
        radial-gradient(ellipse at 30% 30%, rgba(255,255,255,0.06) 0%, transparent 40%),
        radial-gradient(ellipse at 70% 70%, rgba(0,0,0,0.5) 0%, transparent 50%),
        linear-gradient(145deg, #c0c0c0 0%, #a8a8a8 12%, #909090 28%, #787878 48%, #686868 68%, #585858 88%, #4a4a4a 100%)
      `,
      borderRadius: "48% 52% 51% 49% / 52% 48% 52% 48%",
      boxShadow: `
        inset -50px -50px 100px rgba(0,0,0,0.7),
        inset 40px 40px 80px rgba(255,255,255,0.1),
        0 70px 140px rgba(0,0,0,0.7),
        0 40px 80px rgba(0,0,0,0.5)
      `,
      position: "relative",
      filter: "contrast(1.15) brightness(0.92)",
    }}>
      {/* Eyes */}
      <div style={{
        position: "absolute", top: "40%", left: "50%",
        transform: "translate(-50%,-50%)",
        display: "flex", gap: size === 420 ? "60px" : "40px",
      }}>
        {[0, 1].map((i) => (
          <div key={i} style={{
            width: size === 420 ? 70 : 46, height: size === 420 ? 70 : 46,
            backgroundColor: "#ffffff", borderRadius: "50%",
            boxShadow: "inset 0 3px 10px rgba(0,0,0,0.3), 0 4px 12px rgba(0,0,0,0.4)",
            display: "flex", alignItems: "center", justifyContent: "center",
            overflow: "hidden",
          }}>
            <motion.div
              animate={{ scaleY: isBlinking ? 0.1 : 1, x: eyePosition.x, y: eyePosition.y }}
              transition={{ duration: 0.1 }}
              style={{
                width: size === 420 ? 42 : 28, height: size === 420 ? 42 : 28,
                background: "radial-gradient(circle at 35% 35%, #1a1a1a 0%, #000000 100%)",
                borderRadius: "50%", position: "relative",
              }}
            >
              <div style={{
                position: "absolute", top: "20%", left: "25%",
                width: size === 420 ? 14 : 9, height: size === 420 ? 14 : 9,
                background: "radial-gradient(circle, rgba(255,255,255,0.9) 0%, transparent 70%)",
                borderRadius: "50%",
              }} />
            </motion.div>
          </div>
        ))}
      </div>

      {/* Smile */}
      <div style={{
        position: "absolute", top: "62%", left: "50%",
        transform: "translate(-50%,-50%)",
        width: size === 420 ? 60 : 40, height: size === 420 ? 30 : 20,
        borderBottom: `${size === 420 ? 5 : 3}px solid #1a1a1a`,
        borderRadius: "0 0 60px 60px",
      }} />
    </div>
  )
}

// ─── Ecosystem Section ────────────────────────────────────────────────────────
function EcosystemSection({ accentColor, textColor }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <motion.section
      ref={ref} id="the-app"
      initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
      style={{
        minHeight: "100vh", display: "flex", flexDirection: "column",
        alignItems: "center", justifyContent: "center",
        padding: "120px 60px",
      }}
    >
      <motion.h2
        initial={{ opacity: 0, y: 40 }} animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        style={{ fontSize: "64px", marginBottom: "20px", textAlign: "center", fontWeight: 300, letterSpacing: "-0.02em" }}
      >
        Physical meets digital
      </motion.h2>

      <motion.p
        initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        style={{ fontSize: "18px", marginBottom: "100px", textAlign: "center", maxWidth: "600px", opacity: 0.6, lineHeight: "1.7", fontWeight: 400 }}
      >
        Your Stillo lives on your desk, but connects through our app to track moods, build habits, and grow with you.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }} animate={isInView ? { opacity: 1, scale: 1 } : {}}
        transition={{ duration: 1.2, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
        style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "100px", alignItems: "center", maxWidth: "1100px", width: "100%" }}
      >
        {/* Rock */}
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "32px" }}>
          <RockBody isBlinking={false} eyePosition={{ x: 0, y: 0 }} size={280} />
          <div style={{ textAlign: "center" }}>
            <h4 style={{ fontSize: "24px", marginBottom: "12px", fontWeight: 400, letterSpacing: "-0.01em" }}>Physical Anchor</h4>
            <p style={{ fontSize: "15px", opacity: 0.5 }}>Lives on your desk</p>
          </div>
        </div>

        {/* Phone mockup */}
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "32px" }}>
          <div style={{
            width: "240px", height: "480px",
            background: "linear-gradient(135deg, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0.02) 100%)",
            borderRadius: "40px", padding: "12px",
            boxShadow: "0 40px 80px rgba(0,0,0,0.5), inset 0 0 0 1px rgba(255,255,255,0.08)",
            backdropFilter: "blur(20px)",
          }}>
            <div style={{ width: "100%", height: "100%", backgroundColor: "#0f0f0f", borderRadius: "32px", padding: "50px 24px", display: "flex", flexDirection: "column", gap: "20px" }}>
              <div style={{ width: "100%", height: "80px", background: "rgba(255,255,255,0.04)", borderRadius: "20px", border: "1px solid rgba(255,255,255,0.06)" }} />
              <div style={{ width: "100%", height: "140px", background: `linear-gradient(135deg, ${accentColor}15 0%, transparent 100%)`, borderRadius: "20px", border: `1px solid ${accentColor}25` }} />
              <div style={{ width: "100%", height: "80px", background: "rgba(255,255,255,0.04)", borderRadius: "20px", border: "1px solid rgba(255,255,255,0.06)" }} />
            </div>
          </div>
          <div style={{ textAlign: "center" }}>
            <h4 style={{ fontSize: "24px", marginBottom: "12px", fontWeight: 400, letterSpacing: "-0.01em" }}>Companion App</h4>
            <p style={{ fontSize: "15px", opacity: 0.5 }}>Track and connect</p>
          </div>
        </div>
      </motion.div>
    </motion.section>
  )
}

// ─── Features Section ─────────────────────────────────────────────────────────
function FeaturesSection({ accentColor, textColor }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const features = [
    { title: "Emotional Connection", description: "Build a meaningful relationship with your Stillo through daily conversations and shared moments." },
    { title: "Habit Tracking", description: "Develop healthy routines and track your progress with gentle reminders from your companion." },
    { title: "Physical Presence", description: "A tangible anchor in your space that grounds you in the present moment." },
  ]

  return (
    <motion.section
      ref={ref} id="about"
      initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
      style={{ minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "120px 60px" }}
    >
      <motion.h2
        initial={{ opacity: 0, y: 40 }} animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        style={{ fontSize: "64px", marginBottom: "100px", textAlign: "center", fontWeight: 300, letterSpacing: "-0.02em" }}
      >
        More than a rock
      </motion.h2>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "60px", maxWidth: "1200px" }}>
        {features.map((feature, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 60 }} animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, delay: index * 0.2, ease: [0.16, 1, 0.3, 1] }}
            style={{ padding: "48px 36px", background: "rgba(255,255,255,0.02)", borderRadius: "28px", border: "1px solid rgba(255,255,255,0.06)", textAlign: "center", backdropFilter: "blur(10px)" }}
          >
            <h3 style={{ fontSize: "26px", marginBottom: "20px", fontWeight: 400, letterSpacing: "-0.01em" }}>{feature.title}</h3>
            <p style={{ fontSize: "16px", opacity: 0.6, lineHeight: "1.7", fontWeight: 400 }}>{feature.description}</p>
          </motion.div>
        ))}
      </div>
    </motion.section>
  )
}

// ─── CTA Section ──────────────────────────────────────────────────────────────
function CTASection({ accentColor, textColor, showSocialShare }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [copied, setCopied] = useState(false)

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href)
    startTransition(() => setCopied(true))
    setTimeout(() => startTransition(() => setCopied(false)), 2000)
  }
  const handleShare = (platform) => {
    const url = encodeURIComponent(window.location.href)
    const text = encodeURIComponent("Check out Stillo - Your AI-powered pet rock companion")
    const shareUrls = {
      twitter: `https://twitter.com/intent/tweet?text=${text}&url=${url}`,
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${url}`,
      linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${url}`,
    }
    window.open(shareUrls[platform], "_blank", "width=600,height=400")
  }

  return (
    <motion.section
      ref={ref} id="adopt"
      initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
      style={{ minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "120px 60px", textAlign: "center" }}
    >
      <motion.h2
        initial={{ opacity: 0, y: 40 }} animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        style={{ fontSize: "72px", marginBottom: "32px", fontWeight: 300, letterSpacing: "-0.02em" }}
      >
        Adopt Your Stillo
      </motion.h2>

      <motion.p
        initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        style={{ fontSize: "20px", marginBottom: "60px", maxWidth: "600px", opacity: 0.6, lineHeight: "1.7", fontWeight: 400 }}
      >
        Start your journey with a companion that grows with you. Available now.
      </motion.p>

      <motion.button
        initial={{ opacity: 0, scale: 0.9 }} animate={isInView ? { opacity: 1, scale: 1 } : {}}
        transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
        whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.98 }}
        style={{
          fontSize: "18px", padding: "20px 60px",
          backgroundColor: accentColor, color: "#1a1a1a",
          border: "none", borderRadius: "100px", cursor: "pointer",
          fontWeight: 700, letterSpacing: "-0.01em",
          boxShadow: `0 20px 60px ${accentColor}40`,
        }}
      >
        Get Started
      </motion.button>

      {showSocialShare && (
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
          style={{ marginTop: "80px", display: "flex", flexDirection: "column", alignItems: "center", gap: "24px" }}
        >
          <p style={{ fontSize: "14px", opacity: 0.4, fontWeight: 400, letterSpacing: "0.05em", textTransform: "uppercase" }}>
            Share Stillo
          </p>
          <div style={{ display: "flex", gap: "16px", alignItems: "center" }}>
            {["twitter", "facebook", "linkedin"].map((p) => (
              <SocialButton key={p} icon={p} onClick={() => handleShare(p)} accentColor={accentColor} large />
            ))}
            <SocialButton icon="link" onClick={handleCopyLink} accentColor={accentColor} copied={copied} large />
          </div>
        </motion.div>
      )}
    </motion.section>
  )
}

// ─── Social Button ────────────────────────────────────────────────────────────
function SocialButton({ icon, onClick, accentColor, copied = false, large = false }) {
  const size = large ? 48 : 32
  const iconSize = large ? 20 : 16

  const icons = {
    twitter: <svg width={iconSize} height={iconSize} viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg>,
    facebook: <svg width={iconSize} height={iconSize} viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" /></svg>,
    linkedin: <svg width={iconSize} height={iconSize} viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" /></svg>,
    link: copied
      ? <svg width={iconSize} height={iconSize} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="20 6 9 17 4 12" /></svg>
      : <svg width={iconSize} height={iconSize} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" /><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" /></svg>,
  }

  return (
    <motion.button
      whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}
      onClick={onClick}
      style={{
        width: size, height: size, borderRadius: "50%",
        backgroundColor: "rgba(255,255,255,0.06)",
        border: "1px solid rgba(255,255,255,0.1)",
        display: "flex", alignItems: "center", justifyContent: "center",
        cursor: "pointer",
        color: copied ? accentColor : "rgba(255,255,255,0.6)",
        backdropFilter: "blur(10px)",
        transition: "all 0.3s ease",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.backgroundColor = `${accentColor}20`
        e.currentTarget.style.borderColor = `${accentColor}40`
        e.currentTarget.style.color = accentColor
      }}
      onMouseLeave={(e) => {
        if (!copied) {
          e.currentTarget.style.backgroundColor = "rgba(255,255,255,0.06)"
          e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)"
          e.currentTarget.style.color = "rgba(255,255,255,0.6)"
        }
      }}
    >
      {icons[icon]}
    </motion.button>
  )
}
