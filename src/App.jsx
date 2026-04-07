import React, { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import SearchBar from "./components/SearchBar";
import SectionHeader from "./components/SectionHeader";
import ArticleGrid from "./components/ArticleGrid";
import Newsletter from "./components/Newsletter";
import Footer from "./components/Footer";
import articles from "./data/articles.json";
import metrics from "./data/metrics.json";
import { Fish, Waves, ArrowRight, X } from "lucide-react";

function App() {
  void React;
  const [searchQuery, setSearchQuery] = useState("");

  const filteredArticles = articles.filter((article) => {
    const query = searchQuery.toLowerCase();
    return (
      article.title.toLowerCase().includes(query) ||
      article.author.toLowerCase().includes(query) ||
      article.category.toLowerCase().includes(query)
    );
  });


  const marineLifeArticles = articles.filter(
    (article) =>
      article.category === "MARINE LIFE" || article.category === "DEEP SEA"
  );

  const conservationArticles = articles.filter(
    (article) => article.category === "CONSERVATION"
  );

  const expeditionArticles = articles.filter(
    (article) => article.category === "EXPEDITIONS"
  );

  return (
    <>
      <Navbar />
      <Hero />
      <section id="stories" className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-8">
            <SectionHeader
              title="Latest Stories"
              subtitle="Explore inspiring ocean stories, discoveries, and marine life insights."
            />
            <SearchBar
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
            />
          </div>
          {searchQuery.trim() !== "" && (
            <p className="text-sm text-muted mb-8">
              {filteredArticles.length}{" "}
              {filteredArticles.length === 1 ? "story" : "stories"} found
            </p>
          )}

          {filteredArticles.length === 0 && searchQuery ? (
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-cyan-100 text-cyan-500">
                <Fish size={40} />
              </div>

              <h3 className="mb-3 font-['Merriweather'] text-3xl font-bold text-primary">
                No stories found
              </h3>

              <p className="mb-8 max-w-xl text-muted leading-7">
                We couldn't find any articles matching "{searchQuery}". Try
                searching for a different title or author, or clear your search
                to see all stories.
              </p>

              <button
                onClick={() => setSearchQuery("")}
                className="inline-flex items-center gap-2 rounded-full bg-cyan-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-cyan-700"
              >
                <X size={16} />
                Clear Search
              </button>
            </div>
          ) : (
            <ArticleGrid articles={filteredArticles} variant="latest" />
          )}
        </div>
      </section>

      <section id="marine-life" className="bg-light-50 py-20">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeader
            icon={<Fish size={18} />}
            title="Marine Life"
            subtitle="Discover the incredible creatures of our oceans."
          />
          <ArticleGrid articles={marineLifeArticles} variant="default" />
        </div>
      </section>

      <section id="conservation" className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeader
            icon={<Waves size={18} />}
            title="Conservation"
            subtitle="Protecting our oceans for future generations"
            color="green"
          />
          <ArticleGrid articles={conservationArticles} variant="horizontal" />
        </div>
      </section>

      <section id="expeditions" className="bg-dark py-20">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeader
            icon={<ArrowRight size={18} />}
            title="Expeditions"
            subtitle="Journeys to the most remote corners of the ocean"
            dark
          />
          <ArticleGrid articles={expeditionArticles} variant="overlay" />
        </div>
      </section>

      <section id="about" className="bg-cyan-50 py-20">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <div className="w-12 h-12 rounded-full bg-cyan-600 text-white flex items-center justify-center mx-auto mb-5">
            <Waves size={20} />
          </div>

          <h2 className="text-4xl font-bold mb-4 font-serif text-primary">
            About DeepBlue
          </h2>

          <p className="text-muted max-w-3xl mx-auto leading-7 mb-12">
            DeepBlue is a storytelling platform dedicated to the wonders of the
            ocean. We share wildlife discoveries, conservation efforts, and
            inspiring expeditions from beneath the waves.
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            {metrics.map((metric, index) => (
              <div key={index}>
                <h3 className="text-3xl font-bold text-cyan-600">
                  {metric.value}
                </h3>
                <p className="text-sm text-muted mt-2">
                  {metric.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Newsletter />
      <Footer />
    </>
  );
}

export default App;