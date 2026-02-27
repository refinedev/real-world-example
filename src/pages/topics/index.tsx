import { useState } from "react";
import { Link } from "react-router-dom";
import { ITopic } from "../../interfaces";

const cardStyle: React.CSSProperties = {
  display: "block",
  background: "#fff",
  borderRadius: "8px",
  overflow: "hidden",
  textDecoration: "none",
  color: "inherit",
  boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
  transition: "all 0.3s ease",
  height: "100%",
};

const cardHoverStyle: React.CSSProperties = {
  boxShadow: "0 8px 24px rgba(0,0,0,0.12)",
  transform: "translateY(-4px)",
};

const coverStyle: React.CSSProperties = {
  position: "relative",
  height: "180px",
  overflow: "hidden",
  background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
};

const coverOverlayStyle: React.CSSProperties = {
  position: "absolute",
  bottom: "0",
  left: "0",
  right: "0",
  height: "60%",
  background: "linear-gradient(to top, rgba(0,0,0,0.4), transparent)",
};

const imgStyle: React.CSSProperties = {
  width: "100%",
  height: "100%",
  objectFit: "cover",
};

const contentStyle: React.CSSProperties = {
  padding: "20px",
};

const titleStyle: React.CSSProperties = {
  fontSize: "1.25rem",
  fontWeight: "600",
  marginBottom: "12px",
  color: "#333",
  lineHeight: "1.4",
};

const descStyle: React.CSSProperties = {
  fontSize: "0.9rem",
  color: "#666",
  lineHeight: "1.6",
  marginBottom: "16px",
  display: "-webkit-box",
  WebkitLineClamp: 2,
  WebkitBoxOrient: "vertical",
  overflow: "hidden",
};

const metaStyle: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  gap: "16px",
  fontSize: "0.85rem",
  color: "#999",
};

const badgeStyle: React.CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  gap: "4px",
  padding: "4px 12px",
  background: "#f8f9fa",
  borderRadius: "20px",
  fontWeight: "500",
};

const pageHeaderStyle: React.CSSProperties = {
  padding: "40px 0",
  textAlign: "center",
  marginBottom: "20px",
};

const pageTitleStyle: React.CSSProperties = {
  fontSize: "2.5rem",
  fontWeight: "700",
  color: "#333",
  marginBottom: "12px",
};

const pageSubtitleStyle: React.CSSProperties = {
  fontSize: "1.1rem",
  color: "#999",
};

interface TopicCardProps {
  topic: ITopic;
}

const TopicCard: React.FC<TopicCardProps> = ({ topic }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <Link
      to={`/topics/${topic.slug}`}
      style={{ ...cardStyle, ...(isHovered ? cardHoverStyle : {}) }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div style={coverStyle}>
        <img
          src={topic.coverImage}
          alt={topic.title}
          style={imgStyle}
        />
        <div style={coverOverlayStyle} />
      </div>
      <div style={contentStyle}>
        <h2 style={titleStyle}>{topic.title}</h2>
        <p style={descStyle}>{topic.description}</p>
        <div style={metaStyle}>
          <span style={badgeStyle}>
            <i className="ion-document-text"></i>
            {topic.articleCount} 篇文章
          </span>
        </div>
      </div>
    </Link>
  );
};

export const TopicsPage: React.FC = () => {
  const [topics] = useState<ITopic[]>([
    {
      id: 1,
      slug: "javascript-advanced",
      title: "JavaScript 高级编程",
      description: "深入探索 JavaScript 的高级特性和最佳实践，包括闭包、原型链、异步编程等核心概念。",
      coverImage: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=JavaScript+programming+code+abstract+technology+modern+gradient+background&image_size=landscape_16_9",
      articleCount: 24,
      createdAt: "2024-01-15T08:00:00Z"
    },
    {
      id: 2,
      slug: "react-hooks",
      title: "React Hooks 实战指南",
      description: "全面掌握 React Hooks 的使用方法，从基础 useState 到高级 useCallback、useMemo，构建现代化应用。",
      coverImage: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=React+framework+component+atomic+design+modern+technology+gradient&image_size=landscape_16_9",
      articleCount: 18,
      createdAt: "2024-02-20T10:30:00Z"
    },
    {
      id: 3,
      slug: "typescript-mastery",
      title: "TypeScript 精通之路",
      description: "从基础类型到高级类型系统，掌握泛型、条件类型、映射类型等，打造类型安全的企业级应用。",
      coverImage: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=TypeScript+programming+blue+code+abstract+technology+modern+minimalist&image_size=landscape_16_9",
      articleCount: 31,
      createdAt: "2024-03-10T14:45:00Z"
    },
    {
      id: 4,
      slug: "nodejs-backend",
      title: "Node.js 后端开发",
      description: "使用 Node.js 构建高性能后端服务，深入学习 Express、RESTful API、数据库操作等核心技术。",
      coverImage: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Node.js+server+backend+green+technology+abstract+network&image_size=landscape_16_9",
      articleCount: 27,
      createdAt: "2024-04-05T09:20:00Z"
    }
  ]);

  return (
    <div className="topics-page">
      <div style={pageHeaderStyle}>
        <h1 style={pageTitleStyle}>专题合集</h1>
        <p style={pageSubtitleStyle}>精选技术专题，深度系统学习</p>
      </div>
      
      <div className="container">
        <div className="row">
          {topics.map((topic) => (
            <div key={topic.id} className="col-md-6 col-lg-4 mb-4">
              <TopicCard topic={topic} />
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .topics-page {
          background: #f5f5f5;
          min-height: calc(100vh - 120px);
        }
      `}</style>
    </div>
  );
};
