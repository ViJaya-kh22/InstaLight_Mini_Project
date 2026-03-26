import Feed from "./components/pages/Feed"
import CreatePost from "./components/pages/CreatePost"
import { Navigate } from 'react-router-dom';

import { BrowserRouter, Routes, Route } from "react-router-dom"

const App = () => {


  return (
    <div className="h-screen w-screen">
       <BrowserRouter>
        <Routes>
          <Route path='/' element={<Navigate to="/create-post"/>}/>
          <Route path='/create-post' element={<CreatePost/>}/>
          <Route path='/feed'element={<Feed/>}/>
        </Routes>  
       </BrowserRouter>
    </div>
  )
}

export default App
