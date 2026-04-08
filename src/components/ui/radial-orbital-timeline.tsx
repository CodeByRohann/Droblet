"use client";
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Link, Zap } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface TimelineItem {
  id: number;
  title: string;
  date: string;
  content: string;
  category: string;
  icon: React.ElementType;
  relatedIds: number[];
  status: "completed" | "in-progress" | "pending";
  energy: number;
}

interface RadialOrbitalTimelineProps {
  timelineData: TimelineItem[];
  centerText?: React.ReactNode;
}

export default function RadialOrbitalTimeline({
  timelineData,
  centerText
}: RadialOrbitalTimelineProps) {
  const [expandedItems, setExpandedItems] = useState<Record<number, boolean>>(
    {}
  );
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const [viewMode, setViewMode] = useState<"orbital">("orbital");
  const [rotationAngle, setRotationAngle] = useState<number>(0);
  const [autoRotate, setAutoRotate] = useState<boolean>(true);
  const [pulseEffect, setPulseEffect] = useState<Record<number, boolean>>({});
  const [centerOffset, setCenterOffset] = useState<{ x: number; y: number }>({
    x: 0,
    y: 0,
  });
  const [activeNodeId, setActiveNodeId] = useState<number | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const orbitRef = useRef<HTMLDivElement>(null);
  const nodeRefs = useRef<Record<number, HTMLDivElement | null>>({});

  const handleContainerClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === containerRef.current || e.target === orbitRef.current) {
      setExpandedItems({});
      setActiveNodeId(null);
      setPulseEffect({});
      setAutoRotate(true);
    }
  };

  const toggleItem = (id: number) => {
    setExpandedItems((prev) => {
      const newState = { ...prev };
      Object.keys(newState).forEach((key) => {
        if (parseInt(key) !== id) {
          newState[parseInt(key)] = false;
        }
      });

      newState[id] = !prev[id];

      if (!prev[id]) {
        setActiveNodeId(id);
        setAutoRotate(false);

        const relatedItems = getRelatedItems(id);
        const newPulseEffect: Record<number, boolean> = {};
        relatedItems.forEach((relId) => {
          newPulseEffect[relId] = true;
        });
        setPulseEffect(newPulseEffect);

        centerViewOnNode(id);
      } else {
        setActiveNodeId(null);
        setAutoRotate(true);
        setPulseEffect({});
      }

      return newState;
    });
  };

  useEffect(() => {
    let rotationTimer: NodeJS.Timeout;

    if (autoRotate && viewMode === "orbital") {
      rotationTimer = setInterval(() => {
        setRotationAngle((prev) => {
          const newAngle = (prev + 0.2) % 360; // Slightly slower rotation 0.2 instead of 0.3 for elegance
          return Number(newAngle.toFixed(3));
        });
      }, 50);
    }

    return () => {
      if (rotationTimer) {
        clearInterval(rotationTimer);
      }
    };
  }, [autoRotate, viewMode]);

  const centerViewOnNode = (nodeId: number) => {
    if (viewMode !== "orbital" || !nodeRefs.current[nodeId]) return;

    const nodeIndex = timelineData.findIndex((item) => item.id === nodeId);
    const totalNodes = timelineData.length;
    const targetAngle = (nodeIndex / totalNodes) * 360;

    setRotationAngle(270 - targetAngle);
  };

  const calculateNodePosition = (index: number, total: number) => {
    const angle = ((index / total) * 360 + rotationAngle) % 360;
    const radius = 400; // Increased to 400 radius (800px diameter) since the core is much larger
    const radian = (angle * Math.PI) / 180;

    const x = radius * Math.cos(radian) + centerOffset.x;
    const y = radius * Math.sin(radian) + centerOffset.y;

    const zIndex = Math.round(100 + 50 * Math.cos(radian));
    const opacity = Math.max(
      0.4,
      Math.min(1, 0.4 + 0.6 * ((1 + Math.sin(radian)) / 2))
    );

    return { x, y, angle, zIndex, opacity };
  };

  const getRelatedItems = (itemId: number): number[] => {
    const currentItem = timelineData.find((item) => item.id === itemId);
    return currentItem ? currentItem.relatedIds : [];
  };

  const isRelatedToActive = (itemId: number): boolean => {
    if (!activeNodeId) return false;
    const relatedItems = getRelatedItems(activeNodeId);
    return relatedItems.includes(itemId);
  };

  const getStatusStyles = (status: TimelineItem["status"]): string => {
    switch (status) {
      case "completed":
        return "text-white bg-black border-white";
      case "in-progress":
        return "text-black bg-white border-black";
      case "pending":
        return "text-white bg-black/40 border-white/50";
      default:
        return "text-white bg-black/40 border-white/50";
    }
  };

  return (
    <div
      className="w-full min-h-[1100px] flex flex-col items-center justify-center bg-transparent overflow-hidden"
      ref={containerRef}
      onClick={handleContainerClick}
    >
      <div className="relative w-full max-w-7xl h-full flex items-center justify-center">
        <div
          className="absolute w-full h-full flex items-center justify-center"
          ref={orbitRef}
          style={{
            perspective: "1000px",
            transform: `translate(${centerOffset.x}px, ${centerOffset.y}px)`,
          }}
        >
          {/* MASSIVE CORE CIRCLE */}
          <div className="absolute w-[350px] h-[350px] rounded-full bg-gradient-to-br from-[var(--color-adf-red)] via-[var(--color-adf-blue)] to-indigo-900 animate-pulse flex items-center justify-center z-10 shadow-2xl">
            <div className="absolute w-[400px] h-[400px] rounded-full border border-white/20 animate-ping opacity-70" style={{ animationDuration: '3s' }}></div>
            <div
              className="absolute w-[500px] h-[500px] rounded-full border border-white/10 animate-ping opacity-50"
              style={{ animationDuration: '3s', animationDelay: "1s" }}
            ></div>
            <div className="w-[330px] h-[330px] rounded-full bg-[#000820]/90 backdrop-blur-2xl flex items-center justify-center text-center p-8 border border-white/10">
               {centerText}
            </div>
          </div>

          {/* Expanded Orbital Ring */}
          <div className="absolute w-[800px] h-[800px] rounded-full border border-white/10 shadow-orbital"></div>

          {isMounted && timelineData.map((item, index) => {
            const position = calculateNodePosition(index, timelineData.length);
            const isExpanded = expandedItems[item.id];
            const isRelated = isRelatedToActive(item.id);
            const isPulsing = pulseEffect[item.id];
            const Icon = item.icon;

            const nodeStyle = {
              transform: `translate(${position.x}px, ${position.y}px)`,
              zIndex: isExpanded ? 200 : position.zIndex,
              opacity: isExpanded ? 1 : position.opacity,
            };

            return (
              <div
                key={item.id}
                ref={(el) => { nodeRefs.current[item.id] = el; }}
                className="absolute transition-all duration-700 cursor-pointer"
                style={nodeStyle}
                onClick={(e) => {
                  e.stopPropagation();
                  toggleItem(item.id);
                }}
              >
                <div
                  className={`absolute rounded-full -inset-1 ${
                    isPulsing ? "animate-pulse duration-1000" : ""
                  }`}
                  style={{
                    background: `radial-gradient(circle, rgba(255,255,255,0.2) 0%, rgba(255,255,255,0) 70%)`,
                    width: `${item.energy * 0.5 + 40}px`,
                    height: `${item.energy * 0.5 + 40}px`,
                    left: `-${(item.energy * 0.5 + 40 - 40) / 2}px`,
                    top: `-${(item.energy * 0.5 + 40 - 40) / 2}px`,
                  }}
                ></div>

                <div
                  className={`
                  w-20 h-20 rounded-full flex items-center justify-center
                  ${
                    isExpanded
                      ? "bg-white text-black"
                      : isRelated
                      ? "bg-white/50 text-black border-white shadow-[0_0_20px_rgba(255,255,255,0.4)]"
                      : "bg-[#000833]/80 backdrop-blur-md text-white"
                  }
                  border-2 
                  ${
                    isExpanded
                      ? "border-white shadow-[0_0_40px_rgba(255,255,255,0.6)]"
                      : isRelated
                      ? "border-white animate-pulse"
                      : "border-white/20"
                  }
                  transition-all duration-300 transform
                  hover:scale-110
                  ${isExpanded ? "scale-125" : ""}
                `}
                >
                  <Icon size={32} strokeWidth={1.5} />
                </div>

                <div
                  className={`
                  absolute top-24 left-1/2 -translate-x-1/2 whitespace-nowrap
                  text-sm font-bold tracking-widest uppercase
                  transition-all duration-300
                  ${isExpanded ? "text-white opacity-100" : "text-white/60"}
                `}
                >
                  {item.title}
                </div>

                <AnimatePresence>
                {isExpanded && (
                  <motion.div
                    initial={{ opacity: 0, y: 30, x: "-50%", scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, x: "-50%", scale: 1 }}
                    exit={{ opacity: 0, y: 20, x: "-50%", scale: 0.95 }}
                    transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute top-32 left-1/2 z-[300]"
                  >
                    <Card className="w-[500px] bg-white/95 backdrop-blur-3xl border border-white/40 shadow-[0_40px_100px_rgba(0,0,0,0.6)] overflow-hidden text-left p-0 rounded-[2.5rem] relative">
                      <div className="absolute -top-12 left-1/2 -translate-x-1/2 w-px h-12 bg-gradient-to-t from-white/70 to-transparent"></div>
                      
                      {/* Atmospheric Background Icon */}
                      <div className="absolute -right-10 -bottom-10 opacity-[0.03] text-black scale-[5]">
                        <Icon strokeWidth={1} />
                      </div>

                      <CardHeader className="p-10 pb-4 space-y-6 relative z-10">
                        <div className="w-12 h-1.5 bg-[#FF1500] rounded-full" />
                        <CardTitle className="text-5xl font-black tracking-tighter text-[#000820] uppercase leading-[0.9]">
                          {item.title}
                        </CardTitle>
                      </CardHeader>

                      <CardContent className="p-10 pt-0 space-y-8 relative z-10">
                        <p className="text-lg text-slate-700 leading-relaxed font-semibold italic">
                          "{item.content}"
                        </p>
                        
                        <div className="flex items-center gap-4 text-[10px] font-black tracking-[0.3em] text-[#FF1500] uppercase pt-6 border-t border-black/5">
                           <span>Droblet Intelligence Node</span>
                           <div className="flex-1 h-px bg-black/5" />
                           <span>SEC-RES-{item.id}00</span>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
