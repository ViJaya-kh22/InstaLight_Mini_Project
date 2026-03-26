import { useEffect, useState } from "react";
import axios from "axios";

const Feed = () => {
  const [post, setPost] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const response = await axios.get("http://localhost:3000/posts");
      console.log(response.data);

      setPost(response.data.post || []);
    };
    fetchData();
  }, []);

  return (
    <>
      <div className="min-h-screen bg-gray-100 p-4">
        <h1 className="text-2xl font-semibold mb-6 text-center">Feed</h1>

        {/* Pinterest Layout */}
        <div className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
          {post.map((post) => (
            <div
              key={post.id}
              className="break-inside-avoid bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-lg transition"
            >
              <img
                src={post.image}
                alt="post"
                className="w-full object-cover"
              />

              <div className="p-3">
                <p className="text-gray-800 text-sm">{post.caption}</p>

               
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Feed;