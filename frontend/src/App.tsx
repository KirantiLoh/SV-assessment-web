import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import AllPosts from './pages/AllPosts';
import PostForm from './pages/PostForm';
import Preview from './pages/Preview';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Navigate to="/preview" replace />} />
          <Route path="preview" element={<Preview />} />
          <Route path="posts" element={<AllPosts />} />
          <Route path="posts/new" element={<PostForm />} />
          <Route path="posts/edit/:id" element={<PostForm />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;