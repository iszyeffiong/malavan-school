import React, { useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Calendar, Tag, ArrowLeft } from 'lucide-react';
import { blogPosts } from '../data/blogPosts';

const BlogPost = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const post = blogPosts.find(p => p.id === id);

    useEffect(() => {
        if (!post) {
            // Optional: redirect to blog home if not found
            // navigate('/blog');
        } else {
            window.scrollTo(0, 0);
        }
    }, [post]);

    if (!post) {
        return (
            <div className="section container text-center">
                <h2>Post not found</h2>
                <Link to="/blog" className="btn btn-primary">Back to Blog</Link>
            </div>
        );
    }

    return (
        <div className="blog-post-page section container">
            <Link to="/blog" className="back-link">
                <ArrowLeft size={18} /> Back to Blog
            </Link>

            <article className="post-article">
                <header className="post-header text-center">
                    <span className="post-category">{post.category}</span>
                    <h1 className="post-title">{post.title}</h1>
                    <div className="post-meta">
                        <span><Calendar size={16} /> {post.date}</span>
                    </div>
                </header>

                <div className="post-hero-img">
                    <img src={post.image} alt={post.title} />
                </div>

                <div className="post-content" dangerouslySetInnerHTML={{ __html: post.content }}></div>
            </article>

            <style>{`
                .blog-post-page {
                    max-width: 900px !important; /* Override container max-width for reading focus */
                }

                .back-link {
                    display: inline-flex;
                    align-items: center;
                    gap: 8px;
                    color: var(--text-secondary);
                    font-weight: 500;
                    margin-bottom: var(--spacing-xl);
                }
                
                .back-link:hover {
                    color: var(--primary);
                }

                .post-header {
                    margin-bottom: var(--spacing-xl);
                }

                .post-category {
                    display: inline-block;
                    background: var(--surface-variant);
                    color: var(--primary);
                    padding: 4px 12px;
                    border-radius: 20px;
                    font-size: 0.9rem;
                    font-weight: 600;
                    margin-bottom: var(--spacing-md);
                    text-transform: uppercase;
                    letter-spacing: 1px;
                }

                .post-title {
                    font-size: clamp(2rem, 4vw, 3rem);
                    margin-bottom: var(--spacing-md);
                }

                .post-meta {
                    color: var(--text-tertiary);
                    font-size: 1rem;
                    display: flex;
                    justify-content: center;
                    gap: var(--spacing-lg);
                }
                
                .post-hero-img {
                    width: 100%;
                    height: auto;
                    max-height: 500px;
                    border-radius: var(--radius-lg);
                    overflow: hidden;
                    margin-bottom: var(--spacing-xxl);
                    box-shadow: var(--shadow-md);
                }
                
                .post-hero-img img {
                    width: 100%;
                    height: 100%;
                    object-fit: cover;
                }

                .post-content {
                    font-size: 1.15rem;
                    line-height: 1.8;
                    color: var(--text-primary);
                }

                .post-content h3 {
                    margin-top: var(--spacing-xl);
                    margin-bottom: var(--spacing-sm);
                    color: var(--primary);
                }
                
                .post-content p {
                    margin-bottom: var(--spacing-md);
                }
            `}</style>
        </div>
    );
};

export default BlogPost;
