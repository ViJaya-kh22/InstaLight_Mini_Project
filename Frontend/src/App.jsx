import Feed from "./components/Feed"
import CreatePost from "./components/CreatePost"
import { BrowserRouter, Routes, Route } from "react-router-dom"
import { ToastContainer} from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css' 
import Register from "./components/pages/Register";
import Login from ".//components/pages/Login";
import ProtectedRoutes from "./components/ProtectedRoutes";
import  Home from "./components/pages/Home"
import Layout from "./components/Layout"
import Profile from "./components/pages/Profile";

const App = () => {


  return (
    <div className="h-screen w-screen">
      <ToastContainer/>
       <BrowserRouter>
        <Routes>
          <Route path='/' element={<Home/>}/>
          <Route path='/create-post' element={
           <ProtectedRoutes>
           <Layout>  <CreatePost/> </Layout>
            </ProtectedRoutes>
            }/>
          <Route path='/feed' element={
           <ProtectedRoutes>
           <Layout> <Feed/> </Layout>
            </ProtectedRoutes>
          }/>
          <Route path='/profile' element={
           <ProtectedRoutes>
           <Layout> <Profile/> </Layout>
            </ProtectedRoutes>
          }/>
          <Route path='/register' element={<Register/>}/>
          <Route path='/login' element={<Login/>}/>
        </Routes>  
       </BrowserRouter>
    </div>
  )
}

export default App
