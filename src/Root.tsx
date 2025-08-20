import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  interpolate,
  Easing,
  spring,
  Sequence,
  Composition,
} from "remotion";
import "./index.css";

// Enhanced utility function for text animations with multiple effects
const useAdvancedTextAnimation = (
  delay: number = 0,
  duration: number = 60,
  type: "fadeUp" | "slideLeft" | "scale" | "blur" = "fadeUp",
) => {
  const frame = useCurrentFrame();

  const progress = interpolate(frame - delay, [0, duration], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.25, 0.1, 0.25, 1),
  });

  const opacity = interpolate(progress, [0, 1], [0, 1]);

  switch (type) {
    case "fadeUp":
      return {
        opacity,
        transform: `translateY(${interpolate(progress, [0, 1], [60, 0])}px) scale(${interpolate(progress, [0, 1], [0.8, 1])})`,
        filter: `blur(${interpolate(progress, [0, 1], [8, 0])}px)`,
      };
    case "slideLeft":
      return {
        opacity,
        transform: `translateX(${interpolate(progress, [0, 1], [100, 0])}px)`,
      };
    case "scale":
      return {
        opacity,
        transform: `scale(${interpolate(progress, [0, 1], [0.5, 1])}) rotate(${interpolate(progress, [0, 1], [10, 0])}deg)`,
      };
    case "blur":
      return {
        opacity,
        filter: `blur(${interpolate(progress, [0, 1], [20, 0])}px)`,
        transform: `translateY(${interpolate(progress, [0, 1], [30, 0])}px)`,
      };
    default:
      return { opacity, transform: "none" };
  }
};

// Floating orbs background component
const FloatingOrbs: React.FC<{ count?: number; colors?: string[] }> = ({
  count = 8,
  colors = ["bg-blue-400", "bg-purple-400", "bg-pink-400", "bg-cyan-400"],
}) => {
  const frame = useCurrentFrame();

  return (
    <>
      {[...Array(count)].map((_, i) => (
        <div
          key={i}
          className={`absolute rounded-full opacity-20 blur-sm ${colors[i % colors.length]}`}
          style={{
            width: `${60 + i * 20}px`,
            height: `${60 + i * 20}px`,
            left: `${10 + i * 11}%`,
            top: `${20 + Math.sin(frame * 0.02 + i * 1.5) * 15}%`,
            transform: `translateY(${Math.cos(frame * 0.015 + i * 2) * 30}px) scale(${1 + Math.sin(frame * 0.01 + i) * 0.2})`,
          }}
        />
      ))}
    </>
  );
};

// Animated grid background
const AnimatedGrid: React.FC = () => {
  const frame = useCurrentFrame();
  const gridOpacity = interpolate(frame, [0, 60], [0, 0.1]);

  return (
    <div
      className="absolute inset-0"
      style={{
        backgroundImage: `
          linear-gradient(rgba(255,255,255,${gridOpacity}) 1px, transparent 1px),
          linear-gradient(90deg, rgba(255,255,255,${gridOpacity}) 1px, transparent 1px)
        `,
        backgroundSize: "50px 50px",
        transform: `translate(${Math.sin(frame * 0.01) * 10}px, ${Math.cos(frame * 0.01) * 10}px)`,
      }}
    />
  );
};

// Enhanced Title Frame Component
const TitleFrame: React.FC = () => {
  const frame = useCurrentFrame();
  const titleAnimation = useAdvancedTextAnimation(20, 80, "scale");
  const subtitleAnimation = useAdvancedTextAnimation(60, 80, "fadeUp");
  const taglineAnimation = useAdvancedTextAnimation(100, 60, "blur");

  const backgroundGlow = interpolate(frame, [0, 120], [0, 1], {
    easing: Easing.out(Easing.cubic),
  });

  return (
    <AbsoluteFill>
      {/* Multi-layer background */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-purple-950 to-indigo-950" />
      <div
        className="absolute inset-0 bg-gradient-to-t from-purple-900/50 via-transparent to-blue-900/50"
        style={{ opacity: backgroundGlow }}
      />
      <div
        className="absolute inset-0"
        style={{
          background: `radial-gradient(circle at 30% 70%, rgba(168, 85, 247, 0.4) 0%, transparent 50%), 
                      radial-gradient(circle at 70% 30%, rgba(59, 130, 246, 0.3) 0%, transparent 50%)`,
          opacity: backgroundGlow,
        }}
      />

      <FloatingOrbs
        colors={[
          "bg-purple-500",
          "bg-blue-500",
          "bg-indigo-500",
          "bg-violet-500",
        ]}
      />
      <AnimatedGrid />

      <div className="flex items-center justify-center h-full relative z-10">
        <div className="text-center px-8 max-w-6xl">
          <div className="mb-8" style={titleAnimation}>
            <h1 className="text-8xl font-black bg-gradient-to-r from-white via-purple-200 to-blue-200 bg-clip-text text-transparent leading-tight">
              AI-POWERED
            </h1>
          </div>

          <div style={subtitleAnimation}>
            <h2 className="text-5xl font-bold text-transparent bg-gradient-to-r from-purple-300 to-blue-300 bg-clip-text mb-6">
              Social Media Automation
            </h2>
          </div>

          <div style={taglineAnimation}>
            <p className="text-2xl text-purple-200/80 font-light tracking-wide">
              Transform Engagement • Boost Retention • Scale Growth
            </p>
          </div>
        </div>
      </div>

      {/* Subtle particles */}
      {[...Array(12)].map((_, i) => (
        <div
          key={i}
          className="absolute w-1 h-1 bg-white rounded-full"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            opacity: 0.3 + Math.sin(frame * 0.05 + i) * 0.2,
            transform: `scale(${1 + Math.sin(frame * 0.03 + i) * 0.5})`,
          }}
        />
      ))}
    </AbsoluteFill>
  );
};

// Enhanced Problem Frame Component
const ProblemFrame: React.FC = () => {
  const frame = useCurrentFrame();
  const titleAnimation = useAdvancedTextAnimation(15, 60, "fadeUp");
  const point1Animation = useAdvancedTextAnimation(45, 50, "slideLeft");
  const point2Animation = useAdvancedTextAnimation(70, 50, "slideLeft");
  const point3Animation = useAdvancedTextAnimation(95, 50, "slideLeft");

  return (
    <AbsoluteFill>
      {/* Dramatic background */}
      <div className="absolute inset-0 bg-gradient-to-br from-red-950 via-orange-950 to-amber-950" />
      <div
        className="absolute inset-0"
        style={{
          background: `radial-gradient(circle at 20% 80%, rgba(239, 68, 68, 0.3) 0%, transparent 50%), 
                      radial-gradient(circle at 80% 20%, rgba(245, 158, 11, 0.2) 0%, transparent 50%)`,
        }}
      />

      <FloatingOrbs
        colors={["bg-red-500", "bg-orange-500", "bg-yellow-500"]}
        count={6}
      />

      <div className="flex items-center justify-center h-full relative z-10">
        <div className="max-w-6xl mx-auto px-8 text-center">
          <div style={titleAnimation}>
            <h2 className="text-7xl font-black mb-4 bg-gradient-to-r from-red-200 to-orange-200 bg-clip-text text-transparent">
              THE CHALLENGE
            </h2>
            <div className="w-32 h-1 bg-gradient-to-r from-red-400 to-orange-400 mx-auto mb-16 rounded-full" />
          </div>

          <div className="space-y-10">
            <div style={point1Animation}>
              <div className="bg-gradient-to-r from-red-900/50 to-orange-900/50 backdrop-blur-sm rounded-2xl p-8 border border-red-500/20">
                <div className="flex items-center justify-center mb-4">
                  <span className="text-5xl mr-6">⏰</span>
                  <div className="text-left">
                    <h3 className="text-3xl font-bold text-red-100 mb-2">
                      Time Drain
                    </h3>
                    <p className="text-xl text-red-200">
                      Manual social media management consumes 8+ hours daily
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div style={point2Animation}>
              <div className="bg-gradient-to-r from-orange-900/50 to-yellow-900/50 backdrop-blur-sm rounded-2xl p-8 border border-orange-500/20">
                <div className="flex items-center justify-center mb-4">
                  <span className="text-5xl mr-6">📉</span>
                  <div className="text-left">
                    <h3 className="text-3xl font-bold text-orange-100 mb-2">
                      Lost Customers
                    </h3>
                    <p className="text-xl text-orange-200">
                      Inconsistent engagement leads to 40% customer churn
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div style={point3Animation}>
              <div className="bg-gradient-to-r from-yellow-900/50 to-red-900/50 backdrop-blur-sm rounded-2xl p-8 border border-yellow-500/20">
                <div className="flex items-center justify-center mb-4">
                  <span className="text-5xl mr-6">💸</span>
                  <div className="text-left">
                    <h3 className="text-3xl font-bold text-yellow-100 mb-2">
                      Revenue Loss
                    </h3>
                    <p className="text-xl text-yellow-200">
                      Poor retention costs businesses $2M+ annually
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// Enhanced Solution Frame Component
const SolutionFrame: React.FC = () => {
  const frame = useCurrentFrame();
  const titleAnimation = useAdvancedTextAnimation(20, 70, "scale");
  const descAnimation = useAdvancedTextAnimation(60, 70, "fadeUp");
  const ctaAnimation = useAdvancedTextAnimation(110, 50, "blur");

  const aiIconFloat = spring({
    frame: frame - 80,
    fps: 30,
    config: { damping: 8, stiffness: 50 },
  });

  const pulseEffect = interpolate(Math.sin(frame * 0.1), [-1, 1], [0.9, 1.1]);

  return (
    <AbsoluteFill>
      {/* Sophisticated background */}
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-950 via-teal-950 to-cyan-950" />
      <div
        className="absolute inset-0"
        style={{
          background: `radial-gradient(circle at 50% 50%, rgba(16, 185, 129, 0.2) 0%, transparent 70%), 
                      radial-gradient(circle at 30% 70%, rgba(6, 182, 212, 0.15) 0%, transparent 50%)`,
        }}
      />

      <FloatingOrbs
        colors={["bg-emerald-500", "bg-teal-500", "bg-cyan-500"]}
        count={7}
      />

      <div className="flex items-center justify-center h-full relative z-10">
        <div className="max-w-6xl mx-auto px-8 text-center">
          <div style={titleAnimation}>
            <h2 className="text-7xl font-black mb-6 bg-gradient-to-r from-emerald-200 via-teal-200 to-cyan-200 bg-clip-text text-transparent">
              AI-POWERED SOLUTION
            </h2>
          </div>

          <div
            className="relative mb-12"
            style={{
              opacity: descAnimation.opacity,
              transform: `${descAnimation.transform} scale(${aiIconFloat * pulseEffect})`,
            }}
          >
            <div className="text-9xl mb-4 relative">
              🤖
              <div className="absolute inset-0 blur-xl bg-cyan-400/30 rounded-full scale-150" />
            </div>
            <div className="w-24 h-1 bg-gradient-to-r from-emerald-400 to-cyan-400 mx-auto rounded-full" />
          </div>

          <div style={descAnimation}>
            <div className="bg-gradient-to-r from-emerald-900/30 to-cyan-900/30 backdrop-blur-lg rounded-3xl p-10 border border-emerald-500/20">
              <p className="text-3xl text-emerald-100 leading-relaxed font-light mb-6">
                Intelligent automation that{" "}
                <span className="font-bold text-cyan-300">learns</span>,
                <span className="font-bold text-emerald-300"> adapts</span>, and
                <span className="font-bold text-teal-300"> engages</span> your
                audience 24/7
              </p>
              <div style={ctaAnimation}>
                <p className="text-xl text-teal-200 opacity-80">
                  → Maximum retention through smart AI algorithms
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// Enhanced Features Frame Component
const FeaturesFrame: React.FC = () => {
  const titleAnimation = useAdvancedTextAnimation(15, 60, "scale");
  const feature1Animation = useAdvancedTextAnimation(40, 60, "fadeUp");
  const feature2Animation = useAdvancedTextAnimation(55, 60, "fadeUp");
  const feature3Animation = useAdvancedTextAnimation(70, 60, "fadeUp");
  const feature4Animation = useAdvancedTextAnimation(85, 60, "fadeUp");

  const features = [
    {
      icon: "📊",
      title: "Smart Analytics",
      desc: "Real-time insights with predictive intelligence",
      animation: feature1Animation,
      gradient: "from-blue-500 to-purple-500",
    },
    {
      icon: "💬",
      title: "Auto Engagement",
      desc: "AI-powered conversations that feel human",
      animation: feature2Animation,
      gradient: "from-purple-500 to-pink-500",
    },
    {
      icon: "🎯",
      title: "Targeted Content",
      desc: "Personalized posts using machine learning",
      animation: feature3Animation,
      gradient: "from-pink-500 to-red-500",
    },
    {
      icon: "⚡",
      title: "24/7 Automation",
      desc: "Never-ending engagement optimization",
      animation: feature4Animation,
      gradient: "from-red-500 to-orange-500",
    },
  ];

  return (
    <AbsoluteFill>
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-950 via-purple-950 to-pink-950" />
      <div
        className="absolute inset-0"
        style={{
          background: `radial-gradient(circle at 25% 25%, rgba(139, 92, 246, 0.3) 0%, transparent 50%), 
                      radial-gradient(circle at 75% 75%, rgba(236, 72, 153, 0.2) 0%, transparent 50%)`,
        }}
      />

      <FloatingOrbs
        colors={[
          "bg-indigo-500",
          "bg-purple-500",
          "bg-pink-500",
          "bg-violet-500",
        ]}
      />

      <div className="flex items-center justify-center h-full relative z-10">
        <div className="max-w-7xl mx-auto px-8">
          <div style={titleAnimation}>
            <h2 className="text-7xl font-black mb-4 text-center bg-gradient-to-r from-indigo-200 via-purple-200 to-pink-200 bg-clip-text text-transparent">
              KEY FEATURES
            </h2>
            <div className="w-40 h-1 bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 mx-auto mb-16 rounded-full" />
          </div>

          <div className="grid grid-cols-2 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="group" style={feature.animation}>
                <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-lg rounded-3xl p-8 border border-white/10 hover:border-white/20 transition-all duration-500 h-full">
                  <div className="text-center">
                    <div className="text-6xl mb-6 transform group-hover:scale-110 transition-transform duration-300">
                      {feature.icon}
                    </div>
                    <div
                      className={`w-16 h-1 bg-gradient-to-r ${feature.gradient} mx-auto mb-4 rounded-full`}
                    />
                    <h3 className="text-2xl font-bold text-white mb-4">
                      {feature.title}
                    </h3>
                    <p className="text-lg text-gray-300 leading-relaxed">
                      {feature.desc}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// Enhanced Results Frame Component
const ResultsFrame: React.FC = () => {
  const frame = useCurrentFrame();
  const titleAnimation = useAdvancedTextAnimation(15, 60, "scale");
  const stat1Animation = useAdvancedTextAnimation(50, 70, "fadeUp");
  const stat2Animation = useAdvancedTextAnimation(65, 70, "fadeUp");
  const stat3Animation = useAdvancedTextAnimation(80, 70, "fadeUp");

  const stats = [
    {
      value: "85%",
      label: "Increase in\nEngagement",
      animation: stat1Animation,
      color: "text-emerald-300",
    },
    {
      value: "60%",
      label: "Better Customer\nRetention",
      animation: stat2Animation,
      color: "text-teal-300",
    },
    {
      value: "40%",
      label: "Time\nSavings",
      animation: stat3Animation,
      color: "text-cyan-300",
    },
  ];

  return (
    <AbsoluteFill>
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-950 via-teal-950 to-cyan-950" />
      <div
        className="absolute inset-0"
        style={{
          background: `radial-gradient(circle at 50% 20%, rgba(16, 185, 129, 0.3) 0%, transparent 60%), 
                      radial-gradient(circle at 80% 80%, rgba(6, 182, 212, 0.2) 0%, transparent 50%)`,
        }}
      />

      <FloatingOrbs colors={["bg-emerald-500", "bg-teal-500", "bg-cyan-500"]} />

      <div className="flex items-center justify-center h-full relative z-10">
        <div className="max-w-6xl mx-auto px-8 text-center">
          <div style={titleAnimation}>
            <h2 className="text-7xl font-black mb-6 bg-gradient-to-r from-emerald-200 to-cyan-200 bg-clip-text text-transparent">
              PROVEN RESULTS
            </h2>
            <div className="w-32 h-1 bg-gradient-to-r from-emerald-400 to-cyan-400 mx-auto mb-16 rounded-full" />
          </div>

          <div className="grid grid-cols-3 gap-12">
            {stats.map((stat, index) => (
              <div key={index} style={stat.animation}>
                <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-lg rounded-3xl p-8 border border-emerald-500/20">
                  <div className={`text-8xl font-black mb-6 ${stat.color}`}>
                    {stat.value}
                  </div>
                  <div className="w-12 h-1 bg-gradient-to-r from-emerald-400 to-cyan-400 mx-auto mb-4 rounded-full" />
                  <p className="text-xl text-emerald-100 leading-tight font-medium whitespace-pre-line">
                    {stat.label}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// Enhanced Call to Action Frame Component
const CallToActionFrame: React.FC = () => {
  const frame = useCurrentFrame();
  const titleAnimation = useAdvancedTextAnimation(20, 70, "scale");
  const subtitleAnimation = useAdvancedTextAnimation(60, 60, "fadeUp");
  const buttonAnimation = useAdvancedTextAnimation(100, 60, "blur");

  const buttonPulse = spring({
    frame: frame - 120,
    fps: 30,
    config: { damping: 10, stiffness: 100 },
  });

  const glowEffect = interpolate(Math.sin(frame * 0.1), [-1, 1], [0.5, 1]);

  return (
    <AbsoluteFill>
      <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-purple-950 to-indigo-950" />
      <div
        className="absolute inset-0"
        style={{
          background: `radial-gradient(circle at 50% 50%, rgba(168, 85, 247, 0.4) 0%, transparent 70%), 
                      radial-gradient(circle at 30% 80%, rgba(59, 130, 246, 0.3) 0%, transparent 60%)`,
        }}
      />

      <FloatingOrbs
        colors={[
          "bg-purple-500",
          "bg-blue-500",
          "bg-indigo-500",
          "bg-violet-500",
        ]}
      />

      <div className="flex items-center justify-center h-full relative z-10">
        <div className="text-center px-8 max-w-5xl">
          <div style={titleAnimation}>
            <h2 className="text-8xl font-black mb-8 bg-gradient-to-r from-white via-purple-200 to-blue-200 bg-clip-text text-transparent">
              READY TO TRANSFORM?
            </h2>
          </div>

          <div style={subtitleAnimation}>
            <p className="text-3xl text-purple-200 mb-16 font-light leading-relaxed">
              Join <span className="font-bold text-white">10,000+</span>{" "}
              businesses already using
              <br />
              AI automation for explosive growth
            </p>
          </div>

          <div style={buttonAnimation}>
            <div
              className="relative inline-block group cursor-pointer"
              style={{
                transform: `scale(${buttonPulse})`,
              }}
            >
              <div
                className="absolute inset-0 bg-gradient-to-r from-pink-500 to-violet-500 rounded-full blur-lg"
                style={{ opacity: glowEffect * 0.7 }}
              />
              <div className="relative bg-gradient-to-r from-pink-500 to-violet-500 text-white text-3xl font-bold py-6 px-16 rounded-full shadow-2xl group-hover:shadow-pink-500/50 transition-all duration-300">
                Get Started Today
                <div className="absolute inset-0 bg-white/20 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            </div>

            <p className="text-lg text-purple-300 mt-6 opacity-80">
              → Free 14-day trial • No credit card required
            </p>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// Main Video Component
const AIVideoComposition: React.FC = () => {
  return (
    <div>
      <Sequence from={0} durationInFrames={140}>
        <TitleFrame />
      </Sequence>
      <Sequence from={140} durationInFrames={140}>
        <ProblemFrame />
      </Sequence>

      <Sequence from={280} durationInFrames={140}>
        <SolutionFrame />
      </Sequence>

      <Sequence from={420} durationInFrames={160}>
        <FeaturesFrame />
      </Sequence>

      <Sequence from={580} durationInFrames={130}>
        <ResultsFrame />
      </Sequence>

      <Sequence from={710} durationInFrames={170}>
        <CallToActionFrame />
      </Sequence>
    </div>
  );
};

// Root component that registers compositions
export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="AIVideoComposition"
        component={AIVideoComposition}
        durationInFrames={880} // ~29 seconds at 30fps
        fps={30}
        width={1920}
        height={1080}
      />
    </>
  );
};
