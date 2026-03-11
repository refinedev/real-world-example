import React from "react";
import { useParams, Link } from "react-router-dom";
import { useTable, useUpdate, useDelete, useGetIdentity } from "@refinedev/core";
import { IArticle, IUser } from "../../interfaces";
import { mockTopics } from "../../data/mockTopics";
import { getTopicArticles } from "../../data/mockData";
import { ArticleList } from "../../components/article";
import dayjs from "dayjs";

const ArticleSkeleton: React.FC = () => (
  <div className="article-preview">
    <div style={{ display: "flex", alignItems: "center", marginBottom: "1rem" }}>
      <div className="skeleton-avatar"></div>
      <div style={{ marginLeft: "10px", flex: 1 }}>
        <div className="skeleton-line skeleton-line-120"></div>
        <div className="skeleton-line skeleton-line-80"></div>
      </div>
    </div>
    <div className="skeleton-line skeleton-line-70"></div>
    <div className="skeleton-line"></div>
  </div>
);

const TopicDetailSkeleton: React.FC = () => (
  <div className="topic-detail-page">
    <div className="topic-detail-header">
      <div className="topic-detail-cover">
        <div className="skeleton-cover"></div>
        <div className="topic-detail-overlay">
          <div className="container">
            <div className="skeleton-line skeleton-light"></div>
            <div className="skeleton-line skeleton-light skeleton-line-title"></div>
            <div className="skeleton-line skeleton-light skeleton-line-80"></div>
            <div style={{ display: "flex", gap: "1rem" }}>
              <div className="skeleton-line skeleton-light skeleton-line-80"></div>
              <div className="skeleton-line skeleton-light skeleton-line-100"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div className="container page">
      <div className="row">
        <div className="col-md-12">
          <div className="skeleton-line skeleton-line-120"></div>
          <ArticleSkeleton />
          <ArticleSkeleton />
          <ArticleSkeleton />
        </div>
      </div>
    </div>
  </div>
);

const EmptyState: React.FC<{ title?: string; description?: string }> = ({ 
  title = "暂无文章", 
  description = "该专题还没有添加任何文章" 
}) => (
  <div className="empty-state">
    <div className="empty-state-icon">
      <i className="ion-ios-book-outline"></i>
    </div>
    <h3 className="empty-state-title">{title}</h3>
    <p className="empty-state-text">{description}</p>
  </div>
);

const TopicNotFound: React.FC = () => (
  <div className="container page">
    <div className="empty-state">
      <div className="empty-state-icon">
        <i className="ion-ios-help-outline"></i>
      </div>
      <h3 className="empty-state-title">专题不存在</h3>
      <p className="empty-state-text">
        您访问的专题可能已被删除或不存在
        <br />
        <Link to="/topics" style={{ color: "#5cb85c", marginTop: "1rem", display: "inline-block" }}>
          返回专题列表
        </Link>
      </p>
    </div>
  </div>
);

export const TopicDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { data: user } = useGetIdentity<IUser>();
  
  const topic = mockTopics.find(t => t.slug === slug);
  const mockTopicArticles = topic ? getTopicArticles(topic.slug) : [];
  
  const { mutate: updateMutation, isLoading: updateMutationIsLoading } =
    useUpdate();
  const { mutate: deleteMutation, isLoading: deleteMutationIsLoading } =
    useDelete();

  const {
    tableQueryResult,
  } = useTable<IArticle>({
    resource: "articles",
    meta: {
      resource: "articles",
    },
    pagination: {
      current: 1,
      pageSize: 20,
    },
    queryOptions: {
      retry: 1,
      onError: () => {
        console.log("API unavailable, using mock data");
      }
    }
  });

  const favoriteUnFavoriteIslLoading =
    tableQueryResult.isFetching ||
    updateMutationIsLoading ||
    deleteMutationIsLoading;

  const favArticle = (slug: string) => {
    updateMutation({
      resource: "articles",
      id: slug,
      meta: {
        URLSuffix: "favorite",
      },
      values: {},
    });
  };

  const unFavArticle = (slug: string) => {
    deleteMutation({
      resource: "articles",
      id: slug,
      meta: {
        URLSuffix: "favorite",
      },
    });
  };

  if (!topic) {
    return <TopicNotFound />;
  }

  const apiArticles = tableQueryResult.data?.data || [];
  const apiAvailable = apiArticles.length > 0;
  
  const topicArticleSlugs = mockTopicArticles.map(a => a.slug);
  const filteredApiArticles = apiArticles.filter(article => 
    topicArticleSlugs.includes(article.slug)
  );

  const displayArticles = apiAvailable && filteredApiArticles.length > 0 
    ? filteredApiArticles 
    : mockTopicArticles;

  if (tableQueryResult.isLoading) {
    return <TopicDetailSkeleton />;
  }

  return (
    <div className="topic-detail-page">
      <div className="topic-detail-header">
        <div className="topic-detail-cover">
          <img src={topic.coverImage} alt={topic.title} loading="lazy" />
          <div className="topic-detail-overlay">
            <div className="container">
              <Link to="/topics" className="back-link touch-feedback">
                <i className="ion-arrow-left-c"></i> 返回专题列表
              </Link>
              <h1 className="topic-detail-title">{topic.title}</h1>
              <p className="topic-detail-description">{topic.description}</p>
              <div className="topic-detail-meta">
                <span><i className="ion-ios-list" style={{ marginRight: "4px" }}></i>{topic.articleCount} 篇文章</span>
                <span>·</span>
                <span><i className="ion-ios-time" style={{ marginRight: "4px" }}></i>更新于 {dayjs(topic.updatedAt).format("YYYY年MM月DD日")}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div className="container page">
        <div className="row">
          <div className="col-md-12">
            <h2 className="topic-articles-title">
              <i className="ion-ios-paper" style={{ marginRight: "8px" }}></i>
              专题文章
            </h2>
            
            {tableQueryResult.isFetching && !displayArticles.length && (
              <div style={{ display: "flex", justifyContent: "center", padding: "2rem" }}>
                <div style={{ color: "#6b7280" }}>
                  <i className="ion-load-c" style={{ fontSize: "2rem", animation: "spin 1s linear infinite" }}></i>
                </div>
              </div>
            )}

            {!displayArticles.length && !tableQueryResult.isFetching && (
              <EmptyState />
            )}

            {displayArticles.map((item) => {
              return (
                <div key={item.slug} className="touch-feedback">
                  <ArticleList
                    slug={item.slug}
                    author={item.author.username}
                    image={item.author.image}
                    title={item.title}
                    createdAt={dayjs(item.createdAt).format("MMM DD, YYYY")}
                    favCount={item.favoritesCount}
                    description={item.description}
                    tagList={item.tagList}
                    favArticle={(slug: string) => {
                      item.favorited ? unFavArticle(slug) : favArticle(slug);
                    }}
                    isItemFavorited={item.favorited}
                    isItemLoading={favoriteUnFavoriteIslLoading}
                  />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
