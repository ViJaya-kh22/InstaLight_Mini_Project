import { useEffect, useState } from 'react';
import axiosInstance from '../utils/axios';
import { Trash } from 'lucide-react';

const ProfileFeed = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const res = await axiosInstance.get("/profile/posts");
        setPosts(res.data.posts);
      } catch (err) {
        console.error("Error fetching posts", err);
      } finally {
        setLoading(false);
      }
    };
    fetchPosts();
  }, []);

  const deletePost = async (postId) => {
    try {
      await axiosInstance.delete(`/delete/${postId}`)
      setPosts(posts.filter((p) => p._id !== postId))
    } catch (err) {
      console.error("Error deleting post", err)
    }
  }

  if (loading) return <p className="text-center mt-10">Loading...</p>;

  return (
    <section className="bg-gray-100 p-6">
      {posts.length === 0 ? (
        <p className="text-center text-gray-500">No posts yet.</p>
      ) : (
        <div className="max-w-2xl mx-auto grid grid-cols-3 gap-3">
          {posts.map((post) => (
            <div key={post._id} className="bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-md transition">
              <div className="aspect-square overflow-hidden relative group">
                <img
                  src={post.image}
                  alt={post.caption}
                  className="w-full h-full object-cover hover:opacity-80 transition"
                />
                <button
                  onClick={() => deletePost(post._id)}
                  className="absolute top-2 right-2 bg-white p-1.5 rounded-full opacity-0 group-hover:opacity-100 transition text-red-400 hover:text-red-600"
                >
                  <Trash size={14} />
                </button>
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