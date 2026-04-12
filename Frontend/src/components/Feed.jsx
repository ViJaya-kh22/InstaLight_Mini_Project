import { useEffect, useState } from "react";
import { ChevronLeft, Heart, Trash } from "lucide-react"
import { useNavigate } from "react-router-dom";
import axiosInstance from "../utils/axios";


const Feed = () => {

  const navigate = useNavigate();

  const [post, setPost] = useState([]);
  const [likedPosts, setLikedPosts] = useState(new Set());


  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axiosInstance.get("/feed");
        console.log(response.data);

        setPost(response.data.posts || []);
      }
      catch (error) {
        console.log("Error in fetching data", error)
      }
    }
    fetchData();
  }, []);

  const deleteThePost = async (postID) => {

    try {
      await axiosInstance.delete(`delete/${postID}`)
      setPost(post.filter((p) => p._id !== postID))
    } catch (error) {
      console.log("error in deleteThePost :", error);

    }
  }

  const handleLikes = async (postId) => {

    if (likedPosts.has(postId)) return

    try {

      const response = await axiosInstance.patch(`/like/${postId}`)
      console.log("like response :", response.data)

      setPost((prevPosts) =>
        prevPosts.map((p) =>
          p._id === postId ? { ...p, likes: response.data.likes } : p
        )

      );
      setLikedPosts(prev => new Set([...prev, postId]))

    } catch (error) {
      console.log("Error in handleLike feed.jsx : ", error);

    }
  }

  return (
    <>
      <div className="min-h-screen w-screen bg-gray-100 p-4 pb-28">
        <div className="flex justify-center items-center h-12 mb-5 w-full relative">
          <h1 className="text-2xl font-semibold">Feed</h1>
        </div>


        <div className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
          {post.map((post) => (
            <div
              key={post._id}
              className="break-inside-avoid bg-white border border-gray-100 rounded-2xl overflow-hidden mb-4"
            >

              <div className="flex items-center gap-2 px-3 pt-3 pb-1">
                <div className="w-7 h-7 rounded-full bg-pink-100 flex items-center justify-center text-xs font-medium text-pink-700 flex-shrink-0">
                  {post.user.username[0].toUpperCase()}
                </div>
                <span className="text-sm font-medium">{post.user.username}</span>
              </div>

              <img
                src={post.image}
                alt="post"
                className="w-full object-cover"
              />

              <div className="flex justify-between items-start gap-2 px-3 py-2">
                <p className="text-sm text-gray-500 leading-relaxed flex-1">{post.caption}</p>
                <div className="flex gap-2 items-center flex-shrink-0">
                  <button
                    className={`flex items-center gap-1 text-xs px-1 py-1 rounded-md transition hover:bg-gray-100 ${likedPosts.has(post._id) ? "text-pink-500" : "text-gray-400"}`}
                    onClick={() => handleLikes(post._id)}
                  >
                    <Heart
                      size={15}
                      className={likedPosts.has(post._id) ? "fill-pink-400 stroke-pink-500" : "fill-none stroke-current"}
                    />
                    {post.likes ?? 0}
                  </button>
                  <button
                    className="p-1 rounded-md text-gray-400 hover:bg-gray-100 hover:text-red-400 transition"
                    onClick={() => deleteThePost(post._id)}
                  >
                    <Trash size={15} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Feed;