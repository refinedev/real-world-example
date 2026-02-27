import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useTable } from "@refinedev/core";
import { IArticle, ITopic } from "../../interfaces";
import { ArticleList } from "../../components/article";
import dayjs from "dayjs";

const headerStyle: React.CSSProperties = {
  position: "relative",
  background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
  minHeight: "320px",
  marginBottom: "-60px",
  display: "flex",
  alignItems: "flex-end",
};

const headerOverlayStyle: React.CSSProperties = {
  position: "absolute",
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  background: "linear-gradient(180deg, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0.6) 100%)",
};

const headerBgImageStyle: React.CSSProperties = {
  position: "absolute",
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  backgroundSize: "cover",
  backgroundPosition: "center",
  filter: "blur(8px)",
  transform: "scale(1.1)",
};

const headerContentStyle: React.CSSProperties = {
  position: "relative",
  zIndex: 1,
  padding: "40px 20px 80px",
  maxWidth: "900px",
  margin: "0 auto",
  color: "#fff",
};

const breadcrumbStyle: React.CSSProperties = {
  fontSize: "0.9rem",
  opacity: 0.9,
  marginBottom: "16px",
};

const breadcrumbLinkStyle: React.CSSProperties = {
  color: "#fff",
  textDecoration: "none",
  opacity: 0.8,
};

const titleStyle: React.CSSProperties = {
  fontSize: "2.5rem",
  fontWeight: "700",
  marginBottom: "16px",
  lineHeight: "1.3",
};

const descriptionStyle: React.CSSProperties = {
  fontSize: "1.15rem",
  lineHeight: "1.7",
  opacity: 0.95,
  marginBottom: "24px",
};

const metaRowStyle: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  gap: "24px",
  fontSize: "0.95rem",
  opacity: 0.9,
};

const metaItemStyle: React.CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  gap: "6px",
  padding: "6px 14px",
  background: "rgba(255,255,255,0.15)",
  borderRadius: "20px",
};

const articleSectionStyle: React.CSSProperties = {
  position: "relative",
  zIndex: 2,
  padding: "0 20px 40px",
};

const articleContainerStyle: React.CSSProperties = {
  maxWidth: "900px",
  margin: "0 auto",
  background: "#fff",
  borderRadius: "8px",
  boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
  padding: "30px",
};

const sectionTitleStyle: React.CSSProperties = {
  fontSize: "1.35rem",
  fontWeight: "600",
  marginBottom: "20px",
  color: "#333",
  display: "flex",
  alignItems: "center",
  gap: "8px",
};

const topicData: Record<string, ITopic> = {
  "javascript-advanced": {
    id: 1,
    slug: "javascript-advanced",
    title: "JavaScript 高级编程",
    description: "深入探索 JavaScript 的高级特性和最佳实践，包括闭包、原型链、异步编程等核心概念。通过一系列精心设计的文章，带你掌握这门语言的精髓。",
    coverImage: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=JavaScript+programming+code+abstract+technology+modern+gradient+background&image_size=landscape_16_9",
    articleCount: 24,
    createdAt: "2024-01-15T08:00:00Z"
  },
  "react-hooks": {
    id: 2,
    slug: "react-hooks",
    title: "React Hooks 实战指南",
    description: "全面掌握 React Hooks 的使用方法，从基础 useState 到高级 useCallback、useMemo，构建高性能的现代化 React 应用。",
    coverImage: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=React+framework+component+atomic+design+modern+technology+gradient&image_size=landscape_16_9",
    articleCount: 18,
    createdAt: "2024-02-20T10:30:00Z"
  },
  "typescript-mastery": {
    id: 3,
    slug: "typescript-mastery",
    title: "TypeScript 精通之路",
    description: "从基础类型到高级类型系统，掌握泛型、条件类型、映射类型等，打造类型安全的企业级应用开发体系。",
    coverImage: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=TypeScript+programming+blue+code+abstract+technology+modern+minimalist&image_size=landscape_16_9",
    articleCount: 31,
    createdAt: "2024-03-10T14:45:00Z"
  },
  "nodejs-backend": {
    id: 4,
    slug: "nodejs-backend",
    title: "Node.js 后端开发",
    description: "使用 Node.js 构建高性能后端服务，深入学习 Express、RESTful API、数据库操作等核心后端开发技术。",
    coverImage: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Node.js+server+backend+green+technology+abstract+network&image_size=landscape_16_9",
    articleCount: 27,
    createdAt: "2024-04-05T09:20:00Z"
  }
};

export const TopicDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const topic = slug ? topicData[slug] : null;

  const { tableQueryResult } = useTable<IArticle>({
    resource: "articles",
    pagination: {
      current: 1,
      pageSize: 10,
    },
  });

  if (!topic) {
    return (
      <div style={{ padding: "60px 20px", textAlign: "center" }}>
        <h1>专题未找到</h1>
        <p style={{ color: "#999", marginTop: "12px" }}>返回 <Link to="/topics">专题列表</Link></p>
      </div>
    );
  }

  return (
    <>
      <div style={headerStyle}>
        <div style={{ ...headerBgImageStyle, backgroundImage: `url(${topic.coverImage})` }} />
        <div style={headerOverlayStyle} />
        <div style={headerContentStyle}>
          <div style={breadcrumbStyle}>
            <Link style={breadcrumbLinkStyle} to="/topics">专题合集</Link>
            <span style={{ margin: "0 8px" }}>/</span>
            <span>{topic.title}</span>
          </div>
          <h1 style={titleStyle}>{topic.title}</h1>
          <p style={descriptionStyle}>{topic.description}</p>
          <div style={metaRowStyle}>
            <span style={metaItemStyle}>
              <i className="ion-document-text"></i>
              {topic.articleCount} 篇文章
            </span>
            <span style={metaItemStyle}>
              <i className="ion-calendar"></i>
              {dayjs(topic.createdAt).format("YYYY 年 MM 月")}
            </span>
          </div>
        </div>
      </div>

      <div style={articleSectionStyle}>
        <div style={articleContainerStyle}>
          <h2 style={sectionTitleStyle}>
            <i className="ion-ios-list-outline"></i>
            专题文章
          </h2>
          
          {tableQueryResult.isLoading && (
            <div style={{ padding: "40px 0", textAlign: "center", color: "#999" }}>
              加载中...
            </div>
          )}

          {!tableQueryResult.data?.data?.length && !tableQueryResult.isFetching && (
            <div style={{ padding: "40px 0", textAlign: "center", color: "#999" }}>
              暂无文章
            </div>
          )}

          {tableQueryResult?.data?.data.map((item) => (
            <div key={item.slug} style={{ marginBottom: "16px" }}>
              <ArticleList
                slug={item.slug}
                author={item.author.username}
                image={item.author.image}
                title={item.title}
                createdAt={dayjs(item.createdAt).format("MMM DD, YYYY")}
                favCount={item.favoritesCount}
                description={item.description}
                tagList={item.tagList}
                favArticle={() => {}}
                isItemFavorited={item.favorited}
                isItemLoading={false}
              />
            </div>
          ))}
        </div>
      </div>
    </>
  );
};
