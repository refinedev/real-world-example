import { useState, useEffect, useCallback, useRef } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ITopic } from "../../interfaces";
import { mockTopics } from "../../data/mockTopics";
import dayjs from "dayjs";

const TopicSkeleton: React.FC = () => (
  <div className="skeleton-topic">
    <div className="skeleton-cover" style={{ height: "180px" }}></div>
    <div className="skeleton-content">
      <div className="skeleton-line" style={{ height: "24px", width: "80%", marginBottom: "0.75rem" }}></div>
      <div className="skeleton-line" style={{ height: "16px", marginBottom: "0.5rem" }}></div>
      <div className="skeleton-line" style={{ height: "16px", width: "60%" }}></div>
    </div>
  </div>
);

const TopicSkeletonGrid: React.FC = () => (
  <div className="topic-grid">
    <TopicSkeleton />
    <TopicSkeleton />
    <TopicSkeleton />
    <TopicSkeleton />
  </div>
);

const PullToRefresh: React.FC<{ isRefreshing: boolean; pullDistance: number }> = ({ isRefreshing, pullDistance }) => {
  const maxPull = 80;
  const progress = Math.min(pullDistance / maxPull, 1);
  
  return (
    <motion.div
      className="pull-refresh"
      initial={false}
      animate={{ 
        height: isRefreshing ? 60 : pullDistance,
        opacity: pullDistance > 10 || isRefreshing ? 1 : 0
      }}
      transition={{ duration: 0.2 }}
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        overflow: "hidden",
        background: "transparent",
      }}
    >
      {isRefreshing ? (
        <div style={{ display: "flex", alignItems: "center", gap: "8px", color: "#5cb85c" }}>
          <i className="ion-load-c" style={{ fontSize: "1.5rem", animation: "spin 1s linear infinite" }}></i>
          <span>刷新中...</span>
        </div>
      ) : (
        <motion.div
          style={{ display: "flex", alignItems: "center", gap: "8px", color: "#9ca3af" }}
          animate={{ rotate: progress * 180 }}
        >
          <i className="ion-arrow-down-c" style={{ fontSize: "1.5rem" }}></i>
          <span>{progress >= 1 ? "释放刷新" : "下拉刷新"}</span>
        </motion.div>
      )}
    </motion.div>
  );
};

const TopicCard: React.FC<{ topic: ITopic; index: number }> = ({ topic, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ 
        duration: 0.4, 
        delay: index * 0.1,
        ease: "outQuad"
      }}
    >
      <Link to={`/topic/${topic.slug}`} className="topic-card">
        <div className="topic-cover">
          <img src={topic.coverImage} alt={topic.title} loading="lazy" />
          <div className="topic-overlay">
            <span className="topic-article-count">{topic.articleCount} 篇文章</span>
          </div>
        </div>
        <div className="topic-content">
          <h3 className="topic-title">{topic.title}</h3>
          <p className="topic-description">{topic.description}</p>
          <div className="topic-meta">
            <span className="topic-date">
              更新于 {dayjs(topic.updatedAt).format("YYYY年MM月DD日")}
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export const TopicListPage: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [topics, setTopics] = useState<ITopic[]>([]);
  const [pullDistance, setPullDistance] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const startY = useRef(0);
  const isPulling = useRef(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setTopics(mockTopics);
      setIsLoading(false);
    }, 800);
    return () => clearTimeout(timer);
  }, []);

  const handleRefresh = useCallback(async () => {
    setIsRefreshing(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setTopics([...mockTopics].sort(() => Math.random() - 0.5));
    setIsRefreshing(false);
  }, []);

  const handleTouchStart = useCallback((e: TouchEvent) => {
    if (containerRef.current?.scrollTop === 0) {
      startY.current = e.touches[0].clientY;
      isPulling.current = true;
    }
  }, []);

  const handleTouchMove = useCallback((e: TouchEvent) => {
    if (!isPulling.current || isRefreshing) return;
    
    const deltaY = e.touches[0].clientY - startY.current;
    if (deltaY > 0 && containerRef.current?.scrollTop === 0) {
      const resistance = 0.5;
      const pull = Math.min(deltaY * resistance, 120);
      setPullDistance(pull);
    }
  }, [isRefreshing]);

  const handleTouchEnd = useCallback(async () => {
    if (!isPulling.current) return;
    isPulling.current = false;
    
    if (pullDistance > 80 && !isRefreshing) {
      await handleRefresh();
    }
    
    setPullDistance(0);
  }, [pullDistance, isRefreshing, handleRefresh]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    container.addEventListener("touchstart", handleTouchStart, { passive: true });
    container.addEventListener("touchmove", handleTouchMove, { passive: true });
    container.addEventListener("touchend", handleTouchEnd);

    return () => {
      container.removeEventListener("touchstart", handleTouchStart);
      container.removeEventListener("touchmove", handleTouchMove);
      container.removeEventListener("touchend", handleTouchEnd);
    };
  }, [handleTouchStart, handleTouchMove, handleTouchEnd]);

  return (
    <div className="topic-page" ref={containerRef} style={{ overflowY: "auto" }}>
      <PullToRefresh isRefreshing={isRefreshing} pullDistance={pullDistance} />
      
      <div className="topic-header">
        <div className="container">
          <motion.h1
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            专题合集
          </motion.h1>
          <motion.p 
            className="topic-subtitle"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            发现精彩内容，深入探索感兴趣的主题
          </motion.p>
        </div>
      </div>
      
      <div className="container page">
        <AnimatePresence mode="wait">
          {isLoading ? (
            <TopicSkeletonGrid key="skeleton" />
          ) : (
            <motion.div 
              className="topic-grid"
              key="content"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
            >
              {topics.map((topic, index) => (
                <TopicCard key={topic.id} topic={topic} index={index} />
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
