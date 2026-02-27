import { useParams, Link } from "react-router-dom";
import { IArticle } from "../../interfaces";
import { ArticleList } from "../../components/article";
import { Pagination } from "../../components/Pagination";
import { useTable, useUpdate, useDelete } from "@refinedev/core";
import dayjs from "dayjs";

interface ITopic {
  slug: string;
  title: string;
  description: string;
  icon: string;
  color: string;
  tag: string;
}

const mockTopics: Record<string, ITopic> = {
  react: {
    slug: "react",
    title: "React",
    description: "深入探讨 React 生态系统，包括 Hooks、性能优化、状态管理等核心内容",
    icon: "ion-social-react",
    color: "#61dafb",
    tag: "react",
  },
  javascript: {
    slug: "javascript",
    title: "JavaScript",
    description: "从基础到高级，全面掌握 JavaScript 编程语言的核心概念和最佳实践",
    icon: "ion-social-javascript",
    color: "#f7df1e",
    tag: "javascript",
  },
  typescript: {
    slug: "typescript",
    title: "TypeScript",
    description: "学习 TypeScript 类型系统，提升代码质量和开发效率",
    icon: "ion-code",
    color: "#3178c6",
    tag: "typescript",
  },
  nodejs: {
    slug: "nodejs",
    title: "Node.js",
    description: "使用 Node.js 构建高性能后端服务，包含 Express、Koa 等框架",
    icon: "ion-social-nodejs",
    color: "#339933",
    tag: "nodejs",
  },
  frontend: {
    slug: "frontend",
    title: "前端工程化",
    description: "探索现代前端工程化实践，包括构建工具、CI/CD、性能优化等",
    icon: "ion-gear-b",
    color: "#e34c26",
    tag: "web",
  },
  css: {
    slug: "css",
    title: "CSS",
    description: "从布局到动画，掌握现代 CSS 技术和设计模式",
    icon: "ion-paintbrush",
    color: "#264de4",
    tag: "css",
  },
};

export const TopicDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();

  const topic = slug ? mockTopics[slug] : null;

  const { mutate: updateMutation, isLoading: updateMutationIsLoading } =
    useUpdate();
  const { mutate: deleteMutation, isLoading: deleteMutationIsLoading } =
    useDelete();

  const {
    tableQueryResult,
    current,
    setCurrent,
    pageCount,
  } = useTable<IArticle>({
    resource: "articles",
    filters: topic?.tag
      ? [
          {
            field: "tag",
            operator: "eq",
            value: topic.tag,
          },
        ]
      : [],
    pagination: {
      current: 1,
      pageSize: 10,
    },
  });

  const favoriteUnFavoriteIslLoading =
    tableQueryResult.isFetching ||
    updateMutationIsLoading ||
    deleteMutationIsLoading;

  const favArticle = (articleSlug: string) => {
    updateMutation({
      resource: "articles",
      id: articleSlug,
      meta: {
        URLSuffix: "favorite",
      },
      values: {},
    });
  };

  const unFavArticle = (articleSlug: string) => {
    deleteMutation({
      resource: "articles",
      id: articleSlug,
      meta: {
        URLSuffix: "favorite",
      },
    });
  };

  if (!topic) {
    return (
      <div className="topic-detail-page">
        <div className="container">
          <div className="row">
            <div className="col-md-12 text-xs-center" style={{ padding: "4rem 0" }}>
              <i className="ion-sad" style={{ fontSize: "4rem", color: "#ddd", marginBottom: "1rem", display: "block" }} />
              <h3 style={{ color: "#666", marginBottom: "0.5rem" }}>专题不存在</h3>
              <p style={{ color: "#999" }}>抱歉，您访问的专题未找到</p>
              <Link to="/topics" className="btn btn-primary" style={{ marginTop: "1rem" }}>
                返回专题列表
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const articles = tableQueryResult.data?.data || [];

  return (
    <div className="topic-detail-page">
      <div
        style={{
          background: `linear-gradient(135deg, ${topic.color} 0%, ${topic.color}dd 100%)`,
          padding: "4rem 0",
          marginBottom: "2rem",
          color: "#fff",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: "-50%",
            right: "-10%",
            width: "500px",
            height: "500px",
            borderRadius: "50%",
            background: "rgba(255,255,255,0.1)",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: "-30%",
            left: "-5%",
            width: "300px",
            height: "300px",
            borderRadius: "50%",
            background: "rgba(255,255,255,0.08)",
          }}
        />
        <div className="container" style={{ position: "relative", zIndex: 1 }}>
          <div className="row">
            <div className="col-md-12">
              <Link
                to="/topics"
                style={{
                  color: "rgba(255,255,255,0.8)",
                  textDecoration: "none",
                  fontSize: "0.875rem",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.25rem",
                  marginBottom: "1.5rem",
                }}
              >
                <i className="ion-ios-arrow-back" />
                返回专题
              </Link>
              <div style={{ display: "flex", alignItems: "center", gap: "1.5rem", flexWrap: "wrap" }}>
                <div
                  style={{
                    width: "80px",
                    height: "80px",
                    borderRadius: "20px",
                    background: "rgba(255,255,255,0.2)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    backdropFilter: "blur(10px)",
                  }}
                >
                  <i
                    className={topic.icon}
                    style={{
                      fontSize: "2.5rem",
                      color: "#fff",
                    }}
                  />
                </div>
                <div>
                  <h1 style={{ marginBottom: "0.5rem", color: "#fff", fontSize: "2.5rem", fontWeight: 700 }}>
                    {topic.title}
                  </h1>
                  <p style={{ opacity: 0.9, fontSize: "1.125rem", margin: 0 }}>
                    {topic.description}
                  </p>
                </div>
              </div>
              <div style={{ marginTop: "2rem", display: "flex", gap: "2rem", flexWrap: "wrap" }}>
                <div style={{ textAlign: "center" }}>
                  <div style={{ fontSize: "1.5rem", fontWeight: 700 }}>{articles.length > 0 ? articles.length : "-"}</div>
                  <div style={{ fontSize: "0.875rem", opacity: 0.8 }}>文章</div>
                </div>
                <div style={{ textAlign: "center" }}>
                  <div style={{ fontSize: "1.5rem", fontWeight: 700 }}>#{topic.tag}</div>
                  <div style={{ fontSize: "0.875rem", opacity: 0.8 }}>标签</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container">
        <div className="row">
          <div className="col-md-12">
            {tableQueryResult.isLoading && (
              <div className="article-preview" style={{ textAlign: "center", padding: "3rem 0" }}>
                <i className="ion-load-a" style={{ fontSize: "2rem", color: "#ddd", animation: "spin 1s linear infinite" }} />
                <p style={{ color: "#999", marginTop: "1rem" }}>加载文章中...</p>
              </div>
            )}

            {!tableQueryResult.isLoading && articles.length === 0 && (
              <div className="article-preview" style={{ textAlign: "center", padding: "4rem 0" }}>
                <i className="ion-document" style={{ fontSize: "3rem", color: "#ddd", marginBottom: "1rem", display: "block" }} />
                <h4 style={{ color: "#666", marginBottom: "0.5rem" }}>该专题下暂无文章</h4>
                <p style={{ color: "#999" }}>成为第一个贡献者吧！</p>
              </div>
            )}

            {articles.map((article) => (
              <ArticleList
                key={article.slug}
                slug={article.slug}
                author={article.author.username}
                image={article.author.image}
                title={article.title}
                description={article.description}
                createdAt={dayjs(article.createdAt).format("MMM DD, YYYY")}
                favCount={article.favoritesCount}
                tagList={article.tagList}
                favArticle={() =>
                  article.favorited
                    ? unFavArticle(article.slug)
                    : favArticle(article.slug)
                }
                isItemFavorited={article.favorited}
                isItemLoading={favoriteUnFavoriteIslLoading}
              />
            ))}

            {articles.length > 0 && pageCount > 1 && (
              <Pagination
                current={current}
                pageCount={pageCount}
                setCurrent={setCurrent}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
