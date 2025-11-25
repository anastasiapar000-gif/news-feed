import { useState, useEffect } from 'react';
import axios from 'axios';
import PostItem from './PostItem';
import './PostList.css';

const PostList = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        setLoading(true);
        setError(null);
        
        // ЗАГРУЗКА ИЗ API - как требуется в задании
        const response = await axios.get(
          'https://jsonplaceholder.typicode.com/posts?_limit=10'
        );
        
        console.log('Данные загружены из API:', response.data);
        setPosts(response.data);
        
      } catch (err) {
        console.error('Ошибка загрузки:', err);
        setError('Ошибка при загрузке постов с сервера: ' + err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  if (loading) {
    return (
      <div className="post-list">
        <div className="loading-container">
          <div className="spinner"></div>
          <p>Загрузка данных с API...</p>
          <p style={{fontSize: '14px', color: '#999', marginTop: '10px'}}>
            JSONPlaceholder API
          </p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="post-list">
        <div className="error-container">
          <h3>⚠️ Ошибка загрузки</h3>
          <p>{error}</p>
          <button 
            onClick={() => window.location.reload()}
            className="retry-button"
          >
            Попробовать снова
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="post-list">
      <h1>Новостная лента</h1>
      <p className="post-count">
        Загружено постов: {posts.length} 
        <span style={{fontSize: '12px', color: '#666', marginLeft: '10px'}}>
        </span>
      </p>
      
      <div className="posts-container">
        {posts.map(post => (
          <PostItem 
            key={post.id}
            post={post}
          />
        ))}
      </div>
    </div>
  );
};

export default PostList;