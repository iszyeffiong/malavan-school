import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, User, ArrowRight } from 'lucide-react';
import { blogPosts } from '../data/blogPosts';

const Blog = () => {
    return (
        <div className="blog-page section container">
            <div className="section-header text-center">
                <h1>School News & Blog</h1>
                <p>Stay updated with the latest happenings and insights from Malavan School Elioparanwo.</p>
            </div>

            <div className="blog-grid">
                {blogPosts.map((post) => (
                    <article key={post.id} className="card blog-card">
                        <div className="blog-img-wrapper">
                            <img src={post.image} alt={post.title} className="blog-img" />
                            <span className="category-tag">{post.category}</span>
                        </div>
                        <div className="blog-content">
                            <div className="blog-meta">
                                <span className="meta-item"><Calendar size={14} /> {post.date}</span>
                            </div>
                            <h2 className="blog-title">{post.title}</h2>
                            <p className="blog-excerpt">{post.excerpt}</p>
                            <Link to={`/blog/${post.id}`} className="read-more">
                                Read More <ArrowRight size={16} />
                            </Link>
                        </div>
                    </article>
                ))}
            </div>

            <style>{`
                .blog-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
                    gap: var(--spacing-xl);
                }
                
                .blog-card {
                    padding: 0;
                    overflow: hidden;
                    border: none;
                    display: flex;
                    flex-direction: column;
                }
                
                .blog-img-wrapper {
                    position: relative;
                    height: 220px;
                    overflow: hidden;
                }
                
                .blog-img {
                    width: 100%;
                    height: 100%;
                    object-fit: cover;
                    transition: transform 0.3s;
                }
                
                .blog-card:hover .blog-img {
                    transform: scale(1.05);
                }
                
                .category-tag {
                    position: absolute;
                    top: 15px;
                    right: 15px;
                    background: var(--accent);
                    color: var(--on-accent);
                    padding: 4px 12px;
                    border-radius: 20px;
                    font-size: 0.8rem;
                    font-weight: 700;
                    text-transform: uppercase;
                }
                
                .blog-content {
                    padding: var(--spacing-lg);
                    flex-grow: 1;
                    display: flex;
                    flex-direction: column;
                }
                
                .blog-meta {
                    display: flex;
                    gap: var(--spacing-md);
                    font-size: 0.85rem;
                    color: var(--text-tertiary);
                    margin-bottom: var(--spacing-sm);
                }
                
                .meta-item {
                    display: flex;
                    align-items: center;
                    gap: 4px;
                }
                
                .blog-title {
                    font-size: 1.25rem;
                    margin-bottom: var(--spacing-sm);
                    color: var(--text-primary);
                    line-height: 1.4;
                }
                
                .blog-excerpt {
                    color: var(--text-secondary);
                    font-size: 0.95rem;
                    margin-bottom: var(--spacing-lg);
                    flex-grow: 1;
                }
                
                .read-more {
                    display: inline-flex;
                    align-items: center;
                    gap: 6px;
                    color: var(--primary);
                    font-weight: 600;
                    font-size: 0.95rem;
                    transition: gap 0.2s;
                }
                
                .read-more:hover {
                    gap: 10px;
                    color: var(--secondary);
                }
                
                @media (max-width: 600px) {
                    .blog-grid {
                         grid-template-columns: 1fr;
                    }
                }
            `}</style>
        </div>
    );
};

export default Blog;
