import React from "react";
import { Calendar, User, ArrowRight } from "lucide-react";

const ArticleCard = ({ article, variant = "default" }) => {
  void React;

  if (variant === "horizontal") {
    return (
      <article className="group grid overflow-hidden rounded-2xl bg-slate-50 shadow-sm transition hover:shadow-lg md:grid-cols-[220px_1fr]">
        <div className="overflow-hidden">
          <img
            src={article.image}
            alt={article.title}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
        </div>

        <div className="p-6">
          <div className="flex items-center gap-4 text-xs text-muted mb-3">
            <div className="flex items-center gap-1">
              <Calendar size={14} />
              <span>{article.date}</span>
            </div>
            <div className="flex items-center gap-1">
              <User size={14} />
              <span>{article.author}</span>
            </div>
          </div>

          <h3 className="text-xl font-bold mb-3 font-serif text-primary">
            {article.title}
          </h3>

          <p className="text-sm text-muted leading-6 mb-4">
            {article.excerpt}
          </p>

          <button className="inline-flex items-center gap-2 text-sm font-semibold text-cyan-600">
            Read Story <ArrowRight size={16} />
          </button>
        </div>
      </article>
    );
  }

  if (variant === "overlay") {
    return (
      <article className="group relative overflow-hidden rounded-2xl">
        <img
          src={article.image}
          alt={article.title}
          className="h-80 w-full object-cover transition duration-500 group-hover:scale-110"
        />

        <div className="absolute inset-0 bg-linear-to-t from-slate-950 via-slate-900/40 to-transparent" />

        <div className="absolute bottom-0 left-0 p-6">
          <div className="flex items-center gap-4 text-xs text-slate-300 mb-2">
            <div className="flex items-center gap-1">
              <Calendar size={14} />
              <span>{article.date}</span>
            </div>
            <div className="flex items-center gap-1">
              <User size={14} />
              <span>{article.author}</span>
            </div>
          </div>

          <h3 className="text-2xl font-bold font-serif text-white mb-3">
            {article.title}
          </h3>

          <p className="text-sm text-slate-300 mb-4 max-w-lg">
            {article.excerpt}
          </p>
        </div>
      </article>
    );
  }

  return (
    <article className="group overflow-hidden rounded-2xl bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
      <div className="relative overflow-hidden rounded-t-2xl">
        <img
          src={article.image}
          alt={article.title}
          className="h-52 w-full object-cover transition duration-500 group-hover:scale-110"
        />

        {variant === "latest" && (
          <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-medium text-cyan-700 shadow">
            {article.category}
          </span>
        )}
      </div>

      <div className="p-5">
        <div className="mb-3 flex flex-wrap gap-4 text-xs text-muted">
          <div className="flex items-center gap-1">
            <Calendar size={14} />
            <span>{article.date}</span>
          </div>
          <div className="flex items-center gap-1">
            <User size={14} />
            <span>{article.author}</span>
          </div>
        </div>

        <h3 className="mb-3 text-xl font-bold font-serif text-slate-900 group-hover:text-cyan-600 transition">
          {article.title}
        </h3>

        <p className="mb-4 text-sm leading-6 text-slate-600">
          {article.excerpt}
        </p>

        <button className="inline-flex items-center gap-2 text-sm font-semibold text-cyan-600">
          Read Story <ArrowRight size={16} />
        </button>
      </div>
    </article>
  );
};

export default ArticleCard;