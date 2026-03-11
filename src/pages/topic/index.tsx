import { useList } from "@refinedev/core";
import { Link } from "react-router-dom";
import { ITopic } from "../../interfaces";
import dayjs from "dayjs";

export const TopicListPage: React.FC = () => {
  const { data: topics, isLoading } = useList<ITopic>({
    resource: "topics",
    pagination: {
      current: 1,
      pageSize: 10,
    },
  });

  const mockTopics: ITopic[] = [
    {
      id: "1",
      title: "前端技术前沿",
      description: "探索最新的前端技术趋势，包括React、Vue、Angular等框架的最新发展动态，以及WebAssembly、TypeScript等技术的应用实践。",
      coverImage: "https://picsum.photos/seed/topic1/800/400",
      articleCount: 12,
      createdAt: "2024-01-15T00:00:00.000Z",
    },
    {
      id: "2",
      title: "后端架构设计",
      description: "深入探讨微服务架构、分布式系统设计、数据库优化等后端核心技术，分享企业级应用的架构实践经验。",
      coverImage: "https://picsum.photos/seed/topic2/800/400",
      articleCount: 8,
      createdAt: "2024-02-20T00:00:00.000Z",
    },
    {
      id: "3",
      title: "DevOps与CI/CD",
      description: "分享DevOps最佳实践，包括Docker容器化、Kubernetes编排、Jenkins流水线、GitOps等现代化运维技术。",
      coverImage: "https://picsum.photos/seed/topic3/800/400",
      articleCount: 15,
      createdAt: "2024-03-10T00:00:00.000Z",
    },
    {
      id: "4",
      title: "人工智能与机器学习",
      description: "从基础算法到深度学习应用，了解AI/ML在实际项目中的落地，包括自然语言处理、计算机视觉等领域。",
      coverImage: "https://picsum.photos/seed/topic4/800/400",
      articleCount: 20,
      createdAt: "2024-04-05T00:00:00.000Z",
    },
    {
      id: "5",
      title: "移动开发跨平台",
      description: "关注Flutter、React Native等跨平台移动开发技术，分享移动端应用开发的最佳实践和性能优化技巧。",
      coverImage: "https://picsum.photos/seed/topic5/800/400",
      articleCount: 9,
      createdAt: "2024-05-18T00:00:00.000Z",
    },
    {
      id: "6",
      title: "云原生技术",
      description: "探索云原生生态系统，包括Serverless架构、服务网格、可观测性等云原生核心技术的应用与实践。",
      coverImage: "https://picsum.photos/seed/topic6/800/400",
      articleCount: 11,
      createdAt: "2024-06-22T00:00:00.000Z",
    },
  ];

  const displayTopics = topics?.data || mockTopics;

  return (
    <div className="topic-page">
      <div
        className="banner"
        style={{
          background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
          padding: "4rem 0",
          marginBottom: "3rem",
        }}
      >
        <div className="container text-center text-white">
          <h1
            style={{
              fontSize: "2.5rem",
              fontWeight: 700,
              marginBottom: "0.5rem",
            }}
          >
            专题专栏
          </h1>
          <p style={{ fontSize: "1.1rem", opacity: 0.9 }}>
            探索精选技术专题，深度学习专业领域知识
          </p>
        </div>
      </div>
      <div className="container" style={{ paddingBottom: "3rem" }}>
        {isLoading && (
          <div className="text-center py-5">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
            <p className="mt-3 text-muted">Loading topics...</p>
          </div>
        )}
        <div className="row g-4">
          {displayTopics.map((topic) => (
            <div className="col-md-6 col-lg-4" key={topic.id}>
              <Link
                to={`/topic/${topic.id}`}
                style={{ textDecoration: "none" }}
              >
                <div
                  className="card h-100 border-0 shadow-sm"
                  style={{
                    borderRadius: "12px",
                    overflow: "hidden",
                    transition: "all 0.3s ease",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "translateY(-8px)";
                    e.currentTarget.style.boxShadow =
                      "0 20px 40px rgba(0,0,0,0.15)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "translateY(0)";
                    e.currentTarget.style.boxShadow =
                      "0 1px 3px rgba(0,0,0,0.1)";
                  }}
                >
                  <div style={{ position: "relative", overflow: "hidden" }}>
                    <img
                      src={topic.coverImage}
                      alt={topic.title}
                      className="card-img-top"
                      style={{
                        height: "220px",
                        objectFit: "cover",
                        transition: "transform 0.5s ease",
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.transform = "scale(1.05)";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.transform = "scale(1)";
                      }}
                    />
                    <div
                      style={{
                        position: "absolute",
                        top: "12px",
                        right: "12px",
                        background: "rgba(0,0,0,0.7)",
                        color: "white",
                        padding: "4px 12px",
                        borderRadius: "20px",
                        fontSize: "0.85rem",
                        fontWeight: 500,
                      }}
                    >
                      <i className="ion-document-text" style={{ marginRight: "4px" }}></i>
                      {topic.articleCount} 篇
                    </div>
                  </div>
                  <div className="card-body" style={{ padding: "1.5rem" }}>
                    <h5
                      className="card-title"
                      style={{
                        fontSize: "1.25rem",
                        fontWeight: 600,
                        color: "#2d3748",
                        marginBottom: "0.75rem",
                        lineHeight: 1.4,
                      }}
                    >
                      {topic.title}
                    </h5>
                    <p
                      className="card-text"
                      style={{
                        color: "#6b7280",
                        fontSize: "0.95rem",
                        lineHeight: 1.6,
                        marginBottom: "1rem",
                        display: "-webkit-box",
                        WebkitLineClamp: 3,
                        WebkitBoxOrient: "vertical",
                        overflow: "hidden",
                      }}
                    >
                      {topic.description}
                    </p>
                    <div
                      className="d-flex justify-content-between align-items-center"
                      style={{ paddingTop: "0.75rem", borderTop: "1px solid #f0f0f0" }}
                    >
                      <small
                        style={{
                          color: "#9ca3af",
                          fontSize: "0.85rem",
                          display: "flex",
                          alignItems: "center",
                        }}
                      >
                        <i
                          className="ion-calendar"
                          style={{ marginRight: "4px" }}
                        ></i>
                        {dayjs(topic.createdAt).format("YYYY年MM月DD日")}
                      </small>
                      <span
                        style={{
                          color: "#667eea",
                          fontSize: "0.85rem",
                          fontWeight: 500,
                          display: "flex",
                          alignItems: "center",
                        }}
                      >
                        查看专题
                        <i
                          className="ion-arrow-right-c"
                          style={{ marginLeft: "4px" }}
                        ></i>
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
