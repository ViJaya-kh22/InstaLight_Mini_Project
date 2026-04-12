import { SquarePen, X, Check } from 'lucide-react'
import { useEffect, useState } from 'react'
import axiosInstance from '../../utils/axios'
import ProfileFeed from '../ProfileFeed'
import { useNavigate } from 'react-router-dom'
import {toast} from 'react-toastify' 

const Profile = () => {
  const navigate = useNavigate()

  const [profile, setProfile] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [isEditing, setIsEditing] = useState(false)
  const [editForm, setEditForm] = useState({ username: '', bio: '' })
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    fetchProfile()
  }, [])

  const fetchProfile = async () => {
    try {
      const response = await axiosInstance.get("/profile")
      setProfile(response.data.user)
    } catch (error) {
      console.log("Error fetching profile:", error.message)
      setError("Failed to load profile")
    } finally {
      setLoading(false)
    }
  }

  const handleEditClick = () => {
    setEditForm({
      username: profile?.username || '',
      bio: profile?.bio || ''
    })
    setIsEditing(true)
  }

  const handleCancel = () => {
    setIsEditing(false)
    setEditForm({ username: '', bio: '' })
  }

  const handleSave = async () => {
    if (!editForm.username.trim()) return

    setSaving(true)
    try {
      const response = await axiosInstance.patch("/profile/update", {
        username: editForm.username,
        bio: editForm.bio
      })
      setProfile(response.data.userProfile)
      setIsEditing(false)
    } catch (error) {
      console.log("Error saving profile:", error.message)
    } finally {
      setSaving(false)
    }
  }

  const getInitial = (username) => {
    return username ? username.charAt(0).toUpperCase() : "?"
  }

  const LogOut = async () =>{

    try {
      
      const response =  await axiosInstance.post('/auth/logout')
      console.log(response);
      localStorage.removeItem("token");
      navigate("/");
      toast.success("Logged out successfully")

    } catch (error) {
      console.log("Error in logout" , error.message);
      
    }

  }

  if (loading) return (
    <div className="h-screen w-screen flex items-center justify-center">
      <span className="text-gray-400">Loading...</span>
    </div>
  )

  if (error) return (
    <div className="h-screen w-screen flex items-center justify-center">
      <span className="text-red-400">{error}</span>
    </div>
  )

  return (
    <div className="h-screen w-screen bg-gray-100 ">

      <div className="flex gap-5 p-5 items-center pt-18  relative min-h-42 max-w-lg mx-auto mb-12 rounded-2xl ">

        <div className="h-24 w-24 rounded-full bg-pink-500 flex  items-center justify-center shrink-0">
          <span className="text-white text-4xl font-bold">
            {getInitial(profile?.username)}
          </span>
        </div>

        {isEditing ? (

          <div className="flex flex-col gap-3 flex-1 max-w-sm ">
            <input
              type="text"
              value={editForm.username}
              onChange={(e) => setEditForm({ ...editForm, username: e.target.value })}
              placeholder="Username"
              className="border border-gray-300 rounded px-3 py-1.5 text-[16px] focus:outline-none focus:border-gray-500"
            />
            <input
              type="text"
              value={editForm.bio}
              onChange={(e) => setEditForm({ ...editForm, bio: e.target.value })}
              placeholder="Bio"
              className="border border-gray-300 rounded px-3 py-1.5 text-[16px] focus:outline-none focus:border-gray-500"
            />
            <div className="flex gap-2">
              <button
                onClick={handleSave}
                disabled={saving}
                className="flex items-center gap-1 bg-gray-800 text-white px-3 py-1 rounded-sm text-sm disabled:opacity-50 cursor-pointer"
              >
                <Check size={14} /> {saving ? "Saving..." : "Save"}
              </button>
              <button
                onClick={handleCancel}
                className="flex items-center gap-1 border border-gray-300 px-3 py-1 rounded-sm text-sm cursor-pointer"
              >
                <X size={14} /> Cancel
              </button>
            </div>
          </div>
        ) : (

          <div className="flex gap-2 flex-col flex-1 ">
            <span className="font-bold text-[20px]">{profile?.username}</span>
            <span className="text-[18px] text-gray-500">{profile?.bio || "No bio yet"}</span>
             <div className='flex gap-5 items-center'>
              <span
              className="cursor-pointer flex gap-2 items-center bg-gray-800 px-3 py-1 text-white rounded-sm text-sm w-fit mt-1 "
              onClick={handleEditClick}
            >
              Edit <SquarePen size={15} />
            </span>
            <button className='bg-red-600 text-white px-3 rounded-sm text-sm cursor-pointer py-1 mt-1'
            onClick={LogOut}>
            Logout</button>
             </div>
          </div>
        )}

      </div>

      <div>
        <ProfileFeed />
      </div>
    </div>
  )
}

export default Profile