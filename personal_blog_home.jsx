import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const posts = [
  {
    id: 1,
    title: "Getting Started with React",
    category: "Tech",
    description: "An introduction to building user interfaces with React.",
    date: "2025-09-01",
    image: "https://via.placeholder.com/400x200?text=React",
  },
  {
    id: 2,
    title: "Exploring the Mountains",
    category: "Travel",
    description: "A travel diary from my recent mountain adventure.",
    date: "2025-08-20",
    image: "https://via.placeholder.com/400x200?text=Travel",
  },
  {
    id: 3,
    title: "Top 5 Coding Snacks",
    category: "Food",
    description: "A fun list of snacks that keep you energized while coding.",
    date: "2025-08-10",
    image: "https://via.placeholder.com/400x200?text=Food",
  },
  {
    id: 4,
    title: "Understanding Props & State in React",
    category: "Tech",
    description: "Learn the difference between props and state in React.",
    date: "2025-07-25",
    image: "https://via.placeholder.com/400x200?text=Props+%26+State",
  },
  {
    id: 5,
    title: "Responsive Grid Layouts",
    category: "Tech",
    description: "How to build responsive grids with modern CSS.",
    date: "2025-07-10",
    image: "https://via.placeholder.com/400x200?text=Responsive+Grid",
  },
];

export default function BlogHome() {
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const postsPerPage = 3;

  const filteredPosts = posts.filter(
    (post) =>
      (category === "All" || post.category === category) &&
      post.title.toLowerCase().includes(search.toLowerCase())
  );

  const paginatedPosts = filteredPosts.slice(
    (page - 1) * postsPerPage,
    page * postsPerPage
  );

  const totalPages = Math.ceil(filteredPosts.length / postsPerPage);

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      {/* Header */}
      <header className="bg-purple-600 text-white py-6 text-center shadow-md">
        <h1 className="text-4xl font-bold">My Personal Blog</h1>
      </header>

      {/* Controls */}
      <section className="flex flex-col md:flex-row justify-between items-center gap-4 px-6 py-6 max-w-6xl mx-auto">
        {/* Category Filter */}
        <div className="flex gap-2 flex-wrap">
          {["All", "Tech", "Travel", "Food"].map((cat) => (
            <Button
              key={cat}
              variant={category === cat ? "default" : "outline"}
              onClick={() => {
                setCategory(cat);
                setPage(1);
              }}
              className="rounded-xl"
            >
              {cat}
            </Button>
          ))}
        </div>

        {/* Search Input */}
        <Input
          placeholder="Search posts by title..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
          className="w-full md:w-64"
        />
      </section>

      {/* Blog Posts Section */}
      <section className="px-6 py-10 max-w-6xl mx-auto">
        <div className="grid md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-8">
          {paginatedPosts.map((post) => (
            <Card key={post.id} className="rounded-2xl shadow hover:shadow-lg transition">
              <img
                src={post.image}
                alt={post.title}
                className="rounded-t-2xl"
              />
              <CardContent className="p-4">
                <h3 className="text-xl font-semibold mb-2">{post.title}</h3>
                <p className="text-sm text-gray-500 mb-2">{post.date}</p>
                <p className="text-gray-600 mb-4">{post.description}</p>
                <Button variant="outline">Read More</Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Pagination */}
        <div className="flex justify-center mt-8 gap-2">
          {Array.from({ length: totalPages }, (_, i) => (
            <Button
              key={i + 1}
              variant={page === i + 1 ? "default" : "outline"}
              onClick={() => setPage(i + 1)}
              className="rounded-full w-10 h-10"
            >
              {i + 1}
            </Button>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="text-center py-6 bg-gray-800 text-gray-200 mt-10">
        <p>© {new Date().getFullYear()} My Blog. All rights reserved.</p>
      </footer>
    </div>
  );
}
