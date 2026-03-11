import { useList, useOne } from "@refinedev/core";
import { Link, useParams } from "react-router-dom";
import { ITopic, IArticle } from "../../interfaces";
import dayjs from "dayjs";

export const TopicDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();

  const { data: topic, isLoading: topicLoading } = useOne<ITopic>({
    resource: "topics",
    id: id || "",
  });

  const { data: articles, isLoading: articlesLoading } = useList<IArticle>({
    resource: "articles",
    filters: [
      {
        field: "topicId",
        operator: "eq",
        value: id,
      },
    ],
    pagination: {
      current: 1,
      pageSize: 10,
    },
  });

  const mockTopic: ITopic = {
    id: id || "1",
    title: "前端技术前沿",
    description: "探索最新的前端技术趋势，包括React、Vue、Angular等框架的最新发展动态，以及WebAssembly、TypeScript等技术的应用实践。",
    coverImage: "https://picsum.photos/seed/topic1/1200/400",
    articleCount: 12,
    createdAt: "2024-01-15T00:00:00.000Z",
  };

  const mockArticles: IArticle[] = [
    {
      slug: "react-18-features",
      title: "React 18 新特性详解",
      description: "深入了解React 18带来的并发渲染、自动批处理、Suspense改进等重要新特性",
      body: "",
      createdAt: "2024-03-01T00:00:00.000Z",
      updatedAt: "2024-03-01T00:00:00.000Z",
      favorited: false,
      favoritesCount: 156,
      tagList: ["React", "Frontend"],
      author: {
        username: "张三",
        image: "https://picsum.photos/seed/user1/100/100",
        bio: "前端开发工程师",
        following: false,
      },
    },
    {
      slug: "typescript-advanced",
      title: "TypeScript 高级类型技巧",
      description: "掌握TypeScript中的条件类型、映射类型、模板字面量类型等高级特性",
      body: "",
      createdAt: "2024-02-28T00:00:00.000Z",
      updatedAt: "2024-02-28T00:00:00.000Z",
      favorited: true,
      favoritesCount: 234,
      tagList: ["TypeScript", "Frontend"],
      author: {
        username: "李四",
        image: "https://picsum.photos/seed/user2/100/100",
        bio: "全栈开发者",
        following: true,
      },
    },
    {
      slug: "vue3-composition-api",
      title: "Vue 3 Composition API 实战指南",
      description: "从实际项目出发，学习如何使用Composition API构建可维护的Vue应用",
      body: "",
      createdAt: "2024-02-20T00:00:00.000Z",
      updatedAt: "2024-02-20T00:00:00.000Z",
      favorited: false,
      favoritesCount: 89,
      tagList: ["Vue", "Frontend"],
      author: {
        username: "王五",
        image: "https://picsum.photos/seed/user3/100/100",
        bio: "Vue核心贡献者",
        following: false,
      },
    },
    {
      slug: "webassembly-intro",
      title: "WebAssembly 入门与实践",
      description: "了解WebAssembly的基本概念，以及如何在浏览器中运行高性能的C/C++代码",
      body: "",
      createdAt: "2024-02-15T00:00:00.000Z",
      updatedAt: "2024-02-15T00:00:00.000Z",
      favorited: false,
      favoritesCount: 178,
      tagList: ["WebAssembly", "Performance"],
      author: {
        username: "赵六",
        image: "https://picsum.photos/seed/user4/100/100",
        bio: "性能优化专家",
        following: false,
      },
    },
  ];

  const displayTopic = topic?.data || mockTopic;
  const displayArticles = articles?.data || mockArticles;

  return (
    <div className="topic-detail-page">
      <div
        className="topic-header"
        style={{
          backgroundImage: `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url(${displayTopic.coverImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          color: "white",
          padding: "4rem 0",
          marginBottom: "2rem",
        }}
      >
        <div className="container">
          <Link to="/topics" className="text-white mb-3 d-inline-block">
            <i className="ion-arrow-left-c"></i> 返回专题列表
          </Link>
          <h1 className="display-4">{displayTopic.title}</h1>
          <p className="lead">{displayTopic.description}</p>
          <div className="d-flex gap-4">
            <span>
              <i className="ion-document-text"></i> {displayTopic.articleCount} 篇文章
            </span>
            <span>
              <i className="ion-calendar"></i> 创建于 {dayjs(displayTopic.createdAt).format("YYYY年MM月DD日")}
            </span>
          </div>
        </div>
      </div>
      <div className="container page">
        <h2 className="mb-4">专题文章</h2>
        {articlesLoading && (
          <div className="article-preview">Loading articles...</div>
        )}
        {!displayArticles.length && !articlesLoading && (
          <div className="article-preview">
            该专题暂无文章...
          </div>
        )}
        {displayArticles.map((article) => (
          <div className="article-preview" key={article.slug}>
            <div className="article-meta">
              <Link to={`/profile/${article.author.username}`}>
                <img src={article.author.image} alt={article.author.username} />
              </Link>
              <div className="info">
                <Link to={`/profile/${article.author.username}`} className="author">
                  {article.author.username}
                </Link>
                <span className="date">
                  {dayjs(article.createdAt).format("MMM DD, YYYY")}
                </span>
              </div>
              <button
                className={`btn btn-sm pull-xs-right ${
                  article.favorited ? "btn-primary" : "btn-outline-primary"
                }`}
              >
                <i className="ion-heart"></i> {article.favoritesCount}
              </button>
            </div>
            <Link to={`/article/${article.slug}`} className="preview-link">
              <h1>{article.title}</h1>
              <p>{article.description}</p>
              <span>Read more...</span>
              <ul className="tag-list">
                {article.tagList.map((tag, index) => (
                  <li key={index} className="tag-default tag-pill tag-outline">
                    {tag}
                  </li>
                ))}
              </ul>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};
