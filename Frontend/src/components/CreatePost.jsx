import { useNavigate } from 'react-router-dom';
import axiosInstance from '../utils/axios';

const CreatePost = () => {


  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault()

    const formData = new FormData(e.target)

    axiosInstance.post("/create-post", formData)
      .then((res) => {
        console.log(res);
        navigate("/feed")

      })
      .catch((err) => {
        console.log("error in create post", err)
      })
  }

  return (
    <section className="min-h-screen bg-gray-100 flex flex-col items-center justify-center">

      <div className="bg-white p-6 rounded-2xl shadow-lg w-[300px] md:w-[400px]">
        <h2 className="text-xl font-semibold mb-4 text-center">
          Create Post
        </h2>

        <form onSubmit={handleSubmit}>

          <label className="block mb-3">
            <span className="text-sm text-gray-600">Upload Image</span>
            <input
              type="file"
              name="image"
              accept="image/*"
              className="mt-1 w-full border rounded-lg p-2 file:border file:px-3 file:py-1 file:mr-3 file:bg-gray-200 file:cursor-pointer"
            />
          </label>

          <textarea
            type='text'
            name="caption"
            required
            placeholder="Write a caption..."
            className="w-full border rounded-lg p-2 mb-4 resize-none h-24"
          />
          <button className="w-full bg-pink-600 cursor-pointer font-bold text-white py-2 rounded-lg hover:bg-pink-500 transition"
            type="submit">
            Post
          </button>

        </form>
      </div>

    </section>
  );
};

export default CreatePost;