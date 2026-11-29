import React, { useEffect, useRef } from "react";
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Dimensions,
} from "react-native";
import { colors, radius } from "../constants/theme";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const { height: windowHeight } = Dimensions.get("window");

interface DashboardPageProps {
  onLogout: () => void;
}

export default function DashboardPage({ onLogout }: DashboardPageProps) {
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const itemsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    ScrollTrigger.getAll().forEach((t) => t.kill());

    itemsRef.current.forEach((el) => {
      if (!el || !scrollContainerRef.current) return;
      gsap.fromTo(
        el,
        { opacity: 0.25, y: 40 },
        {
          opacity: 1,
          y: 0,
          scrollTrigger: {
            trigger: el,
            scroller: scrollContainerRef.current,
            start: "top 85%",
            end: "top 40%",
            scrub: true,
          },
        }
      );
    });

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return (
    <View style={styles.container}>
      {/* Fixed Minimal Navigation Bar */}
      <View style={styles.navBar}>
        <View style={styles.navBrand}>
          <Text style={styles.navLogo}>HB+</Text>
        </View>
        <TouchableOpacity style={styles.buttonSecondary} onPress={onLogout}>
          <Text style={styles.buttonSecondaryText}>Exit Session</Text>
        </TouchableOpacity>
      </View>

      {/* Inline styles for hiding default scrollbars on web */}
      <style>{`
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
      `}</style>

      {/* Pure Web Scrollable Container with GSAP Scroller & Snap Support */}
      <div
        ref={scrollContainerRef}
        className="no-scrollbar"
        style={{
          height: `${windowHeight}px`,
          overflowY: "auto",
          width: "100%",
          scrollSnapType: "y mandatory",
          scrollbarWidth: "none",
          msOverflowStyle: "none",
        }}
      >
        {/* ================= PAGE 1: IMMERSIVE HERO WITH VIDEO LOOP ================= */}
        <div
          style={{
            height: `${windowHeight}px`,
            scrollSnapAlign: "start",
            position: "relative",
            display: "flex",
            alignItems: "center",
            paddingLeft: "64px",
          }}
        >
          <div style={styles.videoBackground}>
            <video
              autoPlay
              loop
              muted
              playsInline
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                position: "absolute",
                top: 0,
                left: 0,
                zIndex: 0,
                filter: "brightness(0.75) contrast(1.05)",
              }}
            >
              <source
                src="https://assets.mixkit.co/videos/40766/40766-720.mp4"
                type="video/mp4"
              />
            </video>
          </div>

          <View style={styles.heroContent}>
            <Text style={styles.heroBadge}>● LIVE TELEMETRY ACTIVE</Text>
            <Text style={styles.heroTitle}>
              Wellness That Understands Your Lifestyle.
            </Text>
            <Text style={styles.heroDesc}>
              Expert-led, science-backed care tailored to your goals—fitness,
              nutrition, mental health, and recovery, all in one place.
            </Text>
            <View style={styles.scrollPrompt}>
              <Text style={styles.scrollPromptText}>
                SCROLL TO EXPLORE ECOSYSTEM ↓
              </Text>
            </View>
          </View>
        </div>

        {/* ================= PAGE 2: ARCHITECTURAL SCROLL STACK ================= */}
        <div
          style={{
            height: `${windowHeight}px`,
            scrollSnapAlign: "start",
            display: "flex",
            alignItems: "center",
            paddingLeft: "64px",
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "56px",
              width: "100%",
              maxWidth: "1100px",
            }}
          >
            {[
              {
                title: "Real health goes beyond fitness.",
                desc: "It lives at the intersection of body, mind, and gut.",
              },
              {
                title: "Integrated Wellness Ecosystem",
                desc: "Designed around real human needs — combining science-backed assessments with expert-led support across movement, nutrition, recovery, and mental wellbeing.",
              },
              {
                title: "Fully Personalised Solutions",
                desc: "Every wellness journey is tailored to your lifestyle, health history, and goals, with specialists across domains working together for realistic, sustainable results.",
              },
            ].map((item, index) => (
              <div
                key={index}
                ref={(el) => {
                  itemsRef.current[index] = el;
                }}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "16px",
                }}
              >
                <Text style={styles.giantSectionTitle}>{item.title}</Text>
                <Text style={styles.giantSectionDesc}>{item.desc}</Text>
              </div>
            ))}
          </div>
        </div>
      </div>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  navBar: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    zIndex: 100,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 48,
    paddingVertical: 24,
    backgroundColor: "rgba(29, 29, 29, 0.85)",
    borderBottomWidth: 1,
    borderBottomColor: "#2a2a2a",
  },
  navBrand: {
    flexDirection: "row",
    alignItems: "baseline",
    gap: 12,
  },
  navLogo: {
    color: colors.textInverse,
    fontSize: 24,
    fontWeight: "800",
    letterSpacing: -1,
  },
  buttonSecondary: {
    backgroundColor: colors.surface,
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
  },
  buttonSecondaryText: {
    color: colors.textPrimary,
    fontSize: 13,
    fontWeight: "600",
    fontFamily: "Arial",
  },
  videoBackground: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 0,
  },
  heroContent: {
    maxWidth: 900,
    zIndex: 1,
  },
  heroBadge: {
    color: "#2ea44f",
    fontSize: 12,
    fontWeight: "700",
    fontFamily: "monospace",
    marginBottom: 16,
    letterSpacing: 1,
  },
  heroTitle: {
    color: colors.textInverse,
    fontSize: 64,
    fontWeight: "400",
    letterSpacing: -2,
    lineHeight: 72,
    marginBottom: 24,
    textShadowColor: "rgba(0, 0, 0, 0.6)",
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 8,
  },
  heroDesc: {
    color: colors.textMuted,
    fontSize: 20,
    lineHeight: 30,
    marginBottom: 40,
    maxWidth: 700,
  },
  scrollPrompt: {
    marginTop: 16,
  },
  scrollPromptText: {
    color: "#777777",
    fontSize: 12,
    fontFamily: "monospace",
    letterSpacing: 2,
  },
  giantSectionTitle: {
    color: colors.textInverse,
    fontSize: 48,
    fontWeight: "700",
    letterSpacing: -1.5,
    lineHeight: 56,
  },
  giantSectionDesc: {
    color: "#888888",
    fontSize: 18,
    lineHeight: 26,
    maxWidth: 850,
    fontFamily: "Arial",
  },
});
