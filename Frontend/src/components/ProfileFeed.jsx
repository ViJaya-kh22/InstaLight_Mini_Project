import { useEffect, useState } from 'react';
import axiosInstance from '../utils/axios';

const ProfileFeed = () => {  

  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const res = await axiosInstance.get("/profile/posts");
        setPosts(res.data.posts);
        console.log(res.data.posts);
        
      } catch (err) {
        console.error("Error fetching posts", err);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  if (loading) return <p className="text-center mt-10">Loading...</p>;

  return (
    <section className="bg-gray-100 p-6 ">
  {posts.length === 0 ? (
    <p className="text-center text-gray-500">No posts yet.</p>
  ) : (
    <div className="max-w-2xl mx-auto grid grid-cols-3 gap-3">
      {posts.map((post) => (
        <div key={post._id} className="bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-md transition">
          <div className="aspect-square overflow-hidden">
            <img
              src={post.image}
              alt={post.caption}
              className="w-full h-full object-cover hover:opacity-80 transition"
            />
          </div>
          <p className="text-sm text-gray-600 px-3 py-2 truncate">{post.caption}</p>
        </div>
      ))}
    </div>
  )}
</section>
  );
};

export default ProfileFeed;