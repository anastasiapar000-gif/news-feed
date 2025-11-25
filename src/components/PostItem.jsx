import { memo } from 'react'
import './PostItem.css'

const PostItem = memo(({ post }) => {
  return (
    <article className="post-item">
      <div className="post-header">
        <h2 className="post-title">{post.title}</h2>
        <span className="post-id">#{post.id}</span>
      </div>
      
      <div className="post-body">
        <p>{post.body}</p>
      </div>
      
      <div className="post-footer">
        <button className="read-more-btn">
          Читать далее
        </button>
      </div>
    </article>
  )
})

PostItem.displayName = 'PostItem'

export default PostItem