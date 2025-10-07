import { MessageCircle, Users, Zap, Shield, Heart, Star } from "lucide-react";

const AuthImagePattern = ({ title, subtitle }) => {
  const features = [
    { icon: MessageCircle, text: "Real-time messaging", delay: "0s" },
    { icon: Users, text: "Connect with friends", delay: "0.5s" },
    { icon: Zap, text: "Lightning fast", delay: "1s" },
    { icon: Shield, text: "Secure & Private", delay: "1.5s" },
  ];

  const chatBubbles = [
    { text: "Hey! 👋", side: "left", delay: "0s", avatar: "🧑" },
    { text: "Welcome to our chat app!", side: "left", delay: "0.8s", avatar: "🧑" },
    { text: "This looks amazing! ✨", side: "right", delay: "1.6s", avatar: "👤" },
    { text: "Let's start chatting! 💬", side: "right", delay: "2.4s", avatar: "👤" },
  ];

  return (
    <div className="hidden lg:flex items-center justify-center bg-base-200 p-12 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-32 h-32 bg-primary/5 rounded-full animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-secondary/5 rounded-full animate-pulse" style={{ animationDelay: "1s" }}></div>
        <div className="absolute top-1/2 left-1/4 w-24 h-24 bg-accent/5 rounded-full animate-pulse" style={{ animationDelay: "2s" }}></div>
      </div>

      <div className="max-w-md text-center relative z-10">
        {/* Animated chat bubbles */}
        <div className="mb-8 space-y-4">
          {chatBubbles.map((bubble, i) => (
            <div
              key={i}
              className={`flex items-end gap-2 ${bubble.side === "right" ? "flex-row-reverse" : ""} 
                opacity-0 animate-[fadeInUp_0.5s_ease-out_forwards]`}
              style={{ animationDelay: bubble.delay }}
            >
              <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-lg flex-shrink-0">
                {bubble.avatar}
              </div>
              <div
                className={`px-4 py-2 rounded-2xl max-w-[70%] ${
                  bubble.side === "right"
                    ? "bg-primary text-primary-content rounded-br-sm"
                    : "bg-base-300 rounded-bl-sm"
                }`}
              >
                <p className="text-sm">{bubble.text}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Feature cards with hover effect */}
        <div className="grid grid-cols-2 gap-3 mb-8">
          {features.map((feature, i) => (
            <div
              key={i}
              className="bg-base-100 p-4 rounded-xl shadow-sm hover:shadow-md transition-all duration-300
                hover:scale-105 cursor-pointer opacity-0 animate-[fadeInUp_0.5s_ease-out_forwards]
                border border-primary/10"
              style={{ animationDelay: `${2.8 + i * 0.2}s` }}
            >
              <feature.icon className="w-6 h-6 text-primary mx-auto mb-2" />
              <p className="text-xs font-medium">{feature.text}</p>
            </div>
          ))}
        </div>

        {/* Title and subtitle with animation */}
        <div className="opacity-0 animate-[fadeInUp_0.5s_ease-out_forwards]" style={{ animationDelay: "3.6s" }}>
          <h2 className="text-2xl font-bold mb-4 flex items-center justify-center gap-2">
            {title}
            <Heart className="w-6 h-6 text-red-500 animate-pulse" />
          </h2>
          <p className="text-base-content/60">{subtitle}</p>
        </div>

        {/* Floating stars decoration */}
        <div className="absolute top-10 right-10 opacity-0 animate-[fadeInUp_0.5s_ease-out_forwards]" style={{ animationDelay: "4s" }}>
          <Star className="w-6 h-6 text-yellow-500 animate-pulse" />
        </div>
        <div className="absolute bottom-10 left-10 opacity-0 animate-[fadeInUp_0.5s_ease-out_forwards]" style={{ animationDelay: "4.2s" }}>
          <Star className="w-5 h-5 text-yellow-500 animate-pulse" style={{ animationDelay: "0.5s" }} />
        </div>
      </div>

      {/* Custom animations in style tag */}
      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
};

export default AuthImagePattern;
