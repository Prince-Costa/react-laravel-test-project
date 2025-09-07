import { BrowserRouter as Router, Routes, Route } from 'react-router';
import Post from './components/post/Post';
import CreatePost from './components/post/CreatePost';
import Index from './components/Index';
import UpdatePost from './components/post/UpdatePost';
import ShowPost from './components/post/ShowPost';

function App() {
  return (
    <Router>
      <Routes>
          <Route path='/' element={<Index />} />
          <Route path='/post' element={<Post />} />
          <Route path='/post/create' element={<CreatePost/>}/>
          <Route path='/post/update/:id' element={<UpdatePost/>}/>
          <Route path='/post/show/:id' element={<ShowPost/>}/>
      </Routes>
    </Router>
  )
}

export default App
