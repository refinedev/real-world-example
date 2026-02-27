import { Link } from "react-router-dom";

interface ITopic {
  slug: string;
  title: string;
  description: string;
  icon: string;
  color: string;
  articleCount: number;
}

const mockTopics: ITopic[] = [
  {
    slug: "react",
    title: "React",
    description: "深入探讨 React 生态系统，包括 Hooks、性能优化、状态管理等核心内容",
    icon: "ion-social-react",
    color: "#61dafb",
    articleCount: 128,
  },
  {
    slug: "javascript",
    title: "JavaScript",
    description: "从基础到高级，全面掌握 JavaScript 编程语言的核心概念和最佳实践",
    icon: "ion-social-javascript",
    color: "#f7df1e",
    articleCount: 256,
  },
  {
    slug: "typescript",
    title: "TypeScript",
    description: "学习 TypeScript 类型系统，提升代码质量和开发效率",
    icon: "ion-code",
    color: "#3178c6",
    articleCount: 89,
  },
  {
    slug: "nodejs",
    title: "Node.js",
    description: "使用 Node.js 构建高性能后端服务，包含 Express、Koa 等框架",
    icon: "ion-social-nodejs",
    color: "#339933",
    articleCount: 167,
  },
  {
    slug: "frontend",
    title: "前端工程化",
    description: "探索现代前端工程化实践，包括构建工具、CI/CD、性能优化等",
    icon: "ion-gear-b",
    color: "#e34c26",
    articleCount: 95,
  },
  {
    slug: "css",
    title: "CSS",
    description: "从布局到动画，掌握现代 CSS 技术和设计模式",
    icon: "ion-paintbrush",
    color: "#264de4",
    articleCount: 73,
  },
];

export const TopicListPage: React.FC = () => {
  return (
    <div className="topic-page">
      <div
        style={{
          background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
          padding: "4rem 0 5rem",
          marginBottom: "-3rem",
          color: "#fff",
          textAlign: "center",
        }}
      >
        <div className="container">
          <h1 style={{ 
            fontSize: "3rem", 
            fontWeight: 700, 
            marginBottom: "1rem",
            textShadow: "0 2px 4px rgba(0,0,0,0.1)"
          }}>
            探索专题
          </h1>
          <p style={{ 
            fontSize: "1.25rem", 
            opacity: 0.9,
            maxWidth: "600px",
            margin: "0 auto"
          }}>
            发现你感兴趣的技术领域，深入学习前沿知识
          </p>
        </div>
      </div>

      <div className="container" style={{ position: "relative", zIndex: 1 }}>
        <div className="row">
          {mockTopics.map((topic) => (
            <div className="col-md-4" key={topic.slug} style={{ marginBottom: "2rem" }}>
              <Link to={`/topics/${topic.slug}`} style={{ textDecoration: "none" }}>
                <div
                  style={{
                    background: "#fff",
                    borderRadius: "12px",
                    overflow: "hidden",
                    transition: "all 0.3s ease",
                    cursor: "pointer",
                    boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
                    border: "1px solid #f0f0f0",
                    height: "100%",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.boxShadow = "0 8px 24px rgba(0,0,0,0.12)";
                    e.currentTarget.style.transform = "translateY(-4px)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.boxShadow = "0 2px 8px rgba(0,0,0,0.08)";
                    e.currentTarget.style.transform = "translateY(0)";
                  }}
                >
                  <div
                    style={{
                      height: "8px",
                      background: topic.color,
                    }}
                  />
                  <div style={{ padding: "2rem" }}>
                    <div
                      style={{
                        width: "64px",
                        height: "64px",
                        borderRadius: "16px",
                        background: `${topic.color}15`,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        marginBottom: "1.5rem",
                      }}
                    >
                      <i
                        className={topic.icon}
                        style={{
                          fontSize: "2rem",
                          color: topic.color,
                        }}
                      />
                    </div>
                    <h3
                      style={{
                        marginBottom: "0.75rem",
                        color: "#2c3e50",
                        fontSize: "1.5rem",
                        fontWeight: 600,
                      }}
                    >
                      {topic.title}
                    </h3>
                    <p
                      style={{
                        color: "#666",
                        marginBottom: "1.5rem",
                        fontSize: "0.9375rem",
                        lineHeight: "1.6",
                        minHeight: "3rem",
                      }}
                    >
                      {topic.description}
                    </p>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                      }}
                    >
                      <span
                        style={{
                          color: "#999",
                          fontSize: "0.875rem",
                          fontWeight: 500,
                        }}
                      >
                        {topic.articleCount} 篇文章
                      </span>
                      <span
                        style={{
                          color: topic.color,
                          fontSize: "0.875rem",
                          fontWeight: 600,
                          display: "flex",
                          alignItems: "center",
                          gap: "0.25rem",
                        }}
                      >
                        查看专题
                        <i className="ion-ios-arrow-forward" style={{ fontSize: "0.75rem" }} />
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
