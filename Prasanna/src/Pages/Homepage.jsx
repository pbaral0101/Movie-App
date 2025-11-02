import React from 'react';
import { Search, Play, Star, Calendar, Clock, TrendingUp, Film, Popcorn, ChevronRight } from 'lucide-react';

const Homepage = () => {
  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 py-20 lg:py-32">
        <div className="absolute inset-0 bg-grid-white/5"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/10 backdrop-blur-sm text-xs font-medium text-white mb-4">
              <Film className="w-3 h-3" />
              Now Streaming
            </div>
            <h1 className="text-5xl lg:text-6xl font-bold text-white mb-6">
              Discover Your Next Favorite Movie
            </h1>
            <p className="text-xl text-slate-300 mb-8 max-w-2xl mx-auto">
              Stream thousands of movies and TV shows in stunning 4K. New titles added weekly.
            </p>
            
            {/* Search Bar */}
            <div className="max-w-2xl mx-auto mb-8">
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 h-5 w-5" />
                  <input
                    type="text"
                    placeholder="Search movies, actors, genres..."
                    className="w-full pl-10 pr-4 py-3 bg-white/10 backdrop-blur-md border border-white/20 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-white/50 transition-all"
                  />
                </div>
                <button className="inline-flex items-center justify-center px-6 py-3 bg-white text-slate-900 font-medium rounded-lg hover:bg-slate-100 transition-colors sm:w-auto group">
                  <Play className="mr-2 h-4 w-4 fill-current" />
                  Start Watching
                </button>
              </div>
            </div>

            <div className="flex items-center justify-center gap-8 text-sm text-slate-400">
              <div className="flex items-center gap-2">
                <Popcorn className="h-4 w-4" />
                <span>50,000+ titles</span>
              </div>
              <div className="flex items-center gap-2">
                <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                <span>4.8/5 rating</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4" />
                <span>Watch anywhere</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <hr className="border-t border-slate-200" />

      {/* Trending Section */}
      {/* <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 flex items-center gap-3">
                <TrendingUp className="h-8 w-8 text-red-500" />
                Trending Now
              </h2>
              <p className="text-lg text-slate-600 mt-2">Most popular movies this week</p>
            </div>
            <button className="inline-flex items-center gap-2 px-4 py-2 border border-slate-300 rounded-lg text-slate-700 hover:bg-slate-100 transition-colors">
              View All
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="overflow-hidden rounded-lg shadow-md group cursor-pointer hover:shadow-xl transition-all duration-300 bg-white">
                <div className="aspect-w-2 aspect-h-3">
                  <div className="flex items-center justify-center h-64 bg-gradient-to-br from-slate-300 to-slate-400">
                    <Film className="h-12 w-12 text-slate-600" />
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-slate-900 text-sm line-clamp-1">Movie Title {i}</h3>
                  <div className="flex items-center gap-1 mt-1">
                    <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                    <span className="text-xs text-slate-600">8.{i}/10</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section> */}

      <hr className="border-t border-slate-200" />

      {/* Categories Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">
              Browse by Category
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Explore our curated collections across all genres
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Action & Adventure",
                description: "High-octane thrills and epic battles",
                icon: <Play className="h-8 w-8" />,
                color: "text-red-500",
                badge: "125 titles"
              },
              {
                title: "Drama",
                description: "Compelling stories that move the heart",
                icon: <Star className="h-8 w-8" />,
                color: "text-blue-500",
                badge: "89 titles"
              },
              {
                title: "Comedy",
                description: "Laugh out loud with hilarious classics",
                icon: <Popcorn className="h-8 w-8" />,
                color: "text-yellow-500",
                badge: "203 titles"
              },
              {
                title: "Sci-Fi & Fantasy",
                description: "Journey to worlds beyond imagination",
                icon: <Film className="h-8 w-8" />,
                color: "text-purple-500",
                badge: "67 titles"
              },
              {
                title: "Horror",
                description: "Spine-chilling tales that keep you up",
                icon: <TrendingUp className="h-8 w-8" />,
                color: "text-orange-500",
                badge: "156 titles"
              },
              {
                title: "New Releases",
                description: "Fresh from theaters to your screen",
                icon: <Calendar className="h-8 w-8" />,
                color: "text-green-500",
                badge: "This week"
              }
            ].map((category, index) => (
              <div key={index} className="rounded-lg border border-slate-200 p-6 hover:shadow-lg transition-shadow cursor-pointer bg-white">
                <div className="flex items-start justify-between mb-4">
                  <div className={`${category.color}`}>
                    {category.icon}
                  </div>
                  <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-slate-100 text-slate-700">
                    {category.badge}
                  </span>
                </div>
                <h3 className="text-lg font-semibold text-slate-900 mb-2">{category.title}</h3>
                <p className="text-slate-600 text-sm">
                  {category.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <hr className="border-t border-slate-200" />

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-slate-900 to-slate-800 text-white">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Start Your Movie Journey Today
            </h2>
            <p className="text-xl text-slate-300 mb-8">
              Join millions of movie lovers streaming the best entertainment.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="inline-flex items-center justify-center px-8 py-3 bg-white text-slate-900 font-medium rounded-lg hover:bg-slate-100 transition-colors group">
                <Play className="mr-2 h-5 w-5 fill-current" />
                Start Free Trial
                <ChevronRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>
              <button className="inline-flex items-center justify-center px-8 py-3 border border-white text-white font-medium rounded-lg hover:bg-white hover:text-slate-900 transition-all">
                View Plans
              </button>
            </div>
            <p className="mt-6 text-sm text-slate-400">
              7-day free trial • No commitment • Cancel anytime
            </p>
          </div>
        </div>
      </section>
    </>
  );
};

export default Homepage;