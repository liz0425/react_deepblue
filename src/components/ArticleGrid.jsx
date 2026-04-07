import React from "react";
import ArticleCard from "./ArticleCard";

const ArticleGrid = ({ articles, variant = "default" }) => {
  void React;

  if (variant === "horizontal" || variant === "overlay") {
    return (
      <div className="grid gap-6 md:grid-cols-2">
        {articles.map((article, index) => (
          <ArticleCard key={index} article={article} variant={variant} />
        ))}
      </div>
    );
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {articles.map((article, index) => (
        <ArticleCard key={index} article={article} variant={variant} />
      ))}
    </div>
  );
};

export default ArticleGrid;