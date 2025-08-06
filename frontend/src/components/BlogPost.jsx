'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { FaArrowLeft, FaCalendarAlt, FaUser, FaTags, FaBookmark, FaShare, FaEye, FaHeart, FaTwitter, FaLinkedin, FaFacebook, FaCopy, FaClock } from 'react-icons/fa';

const BlogPost = ({ id }) => {
  const router = useRouter();
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [isLiked, setIsLiked] = useState(false);
  const [likes, setLikes] = useState(0);

  // Mock blog data - in a real app, this would come from an API
  const blogs = [
    {
      id: 1,
      title: "Building Scalable React Applications with Modern Patterns",
      excerpt: "Learn how to structure large React applications using modern patterns like Compound Components, Render Props, and Custom Hooks. This comprehensive guide covers best practices for maintainable code.",
      content: `
# Building Scalable React Applications with Modern Patterns

React has evolved significantly over the years, and with it, the patterns we use to build applications have also matured. In this comprehensive guide, we'll explore modern patterns that help create scalable, maintainable React applications.

## Introduction

As React applications grow in complexity, maintaining clean, readable code becomes increasingly challenging. Modern React patterns provide elegant solutions to common problems while promoting code reusability and maintainability.

## 1. Compound Components Pattern

The Compound Components pattern allows you to create components that work together while maintaining a clean API.

\`\`\`jsx
const Tabs = ({ children }) => {
  const [activeTab, setActiveTab] = useState(0);
  
  return (
    <TabsContext.Provider value={{ activeTab, setActiveTab }}>
      {children}
    </TabsContext.Provider>
      );
};

const TabList = ({ children }) => (
  <div className="flex border-b border-gray-200">
    {children}
  </div>
);

const Tab = ({ index, children }) => {
  const { activeTab, setActiveTab } = useContext(TabsContext);
  
  return (
    <button
      className={\`px-4 py-2 \${activeTab === index ? 'border-b-2 border-blue-500' : ''}\`}
      onClick={() => setActiveTab(index)}
    >
      {children}
    </button>
  );
};
\`\`\`

## 2. Render Props Pattern

Render props provide a way to share code between components using a prop whose value is a function.

\`\`\`jsx
const MouseTracker = ({ render }) => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  
  useEffect(() => {
    const handleMouseMove = (event) => {
      setPosition({ x: event.clientX, y: event.clientY });
    };
    
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);
  
  return render(position);
};

// Usage
<MouseTracker
  render={({ x, y }) => (
    <div>
      Mouse position: {x}, {y}
    </div>
  )}
/>
\`\`\`

## 3. Custom Hooks

Custom hooks allow you to extract component logic into reusable functions.

\`\`\`jsx
const useLocalStorage = (key, initialValue) => {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error(error);
      return initialValue;
    }
  });

  const setValue = (value) => {
    try {
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      setStoredValue(valueToStore);
      window.localStorage.setItem(key, JSON.stringify(valueToStore));
    } catch (error) {
      console.error(error);
    }
  };

  return [storedValue, setValue];
};
\`\`\`

## 4. Context API for State Management

For smaller applications, the Context API provides a built-in solution for state management.

\`\`\`jsx
const ThemeContext = createContext();

const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState('light');
  
  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };
  
  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};
\`\`\`

## 5. Performance Optimization

### React.memo for Component Memoization

\`\`\`jsx
const ExpensiveComponent = React.memo(({ data }) => {
  return (
    <div>
      {data.map(item => (
        <div key={item.id}>{item.name}</div>
      ))}
    </div>
  );
});
\`\`\`

### useMemo for Expensive Calculations

\`\`\`jsx
const ExpensiveCalculation = ({ items }) => {
  const expensiveValue = useMemo(() => {
    return items.reduce((acc, item) => acc + item.value, 0);
  }, [items]);
  
  return <div>{expensiveValue}</div>;
};
\`\`\`

## 6. Error Boundaries

Error boundaries catch JavaScript errors anywhere in their child component tree.

\`\`\`jsx
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error('Error caught by boundary:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return <h1>Something went wrong.</h1>;
    }

    return this.props.children;
  }
}
\`\`\`

## Best Practices

1. **Keep components small and focused**
2. **Use TypeScript for better type safety**
3. **Implement proper error handling**
4. **Write comprehensive tests**
5. **Use React DevTools for debugging**
6. **Optimize bundle size with code splitting**

## Conclusion

Modern React patterns provide powerful tools for building scalable applications. By combining these patterns thoughtfully, you can create maintainable, performant, and user-friendly applications.

Remember that patterns are tools - use them when they solve real problems in your application, not just for the sake of using them.
      `,
      author: "Partho Protim Sarkar",
      date: "2024-01-15",
      readTime: "8 min read",
      category: "react",
      tags: ["React", "JavaScript", "Web Development", "Best Practices"],
      image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&h=400&fit=crop",
      views: 1247,
      likes: 89,
      featured: true
    },
    {
      id: 2,
      title: "Mastering JavaScript Async/Await: A Complete Guide",
      excerpt: "Deep dive into JavaScript's async/await syntax, error handling, and practical examples for real-world applications. Perfect for developers looking to improve their async programming skills.",
      content: `
# Mastering JavaScript Async/Await: A Complete Guide

Async/await has revolutionized how we handle asynchronous operations in JavaScript. It provides a more readable and maintainable way to work with promises.

## Understanding Async/Await

Async/await is syntactic sugar over promises, making asynchronous code look and behave more like synchronous code.

\`\`\`javascript
// Before async/await
fetch('/api/data')
  .then(response => response.json())
  .then(data => console.log(data))
  .catch(error => console.error(error));

// With async/await
async function fetchData() {
  try {
    const response = await fetch('/api/data');
    const data = await response.json();
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}
\`\`\`

## Error Handling

Proper error handling is crucial in async operations.

\`\`\`javascript
async function handleUserData(userId) {
  try {
    const user = await fetchUser(userId);
    const posts = await fetchUserPosts(userId);
    const comments = await fetchUserComments(userId);
    
    return { user, posts, comments };
  } catch (error) {
    console.error('Error fetching user data:', error);
    throw new Error('Failed to fetch user data');
  }
}
\`\`\`

## Parallel Execution

Use Promise.all() for parallel execution of independent async operations.

\`\`\`javascript
async function fetchUserData(userId) {
  const [user, posts, comments] = await Promise.all([
    fetchUser(userId),
    fetchUserPosts(userId),
    fetchUserComments(userId)
  ]);
  
  return { user, posts, comments };
}
\`\`\`

## Advanced Patterns

### Async Iterators

\`\`\`javascript
async function* asyncGenerator() {
  for (let i = 0; i < 5; i++) {
    await new Promise(resolve => setTimeout(resolve, 1000));
    yield i;
  }
}

for await (const value of asyncGenerator()) {
  console.log(value);
}
\`\`\`

### Custom Async Utilities

\`\`\`javascript
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

const retry = async (fn, retries = 3, delay = 1000) => {
  try {
    return await fn();
  } catch (error) {
    if (retries === 0) throw error;
    await delay(delay);
    return retry(fn, retries - 1, delay * 2);
  }
};
\`\`\`

## Real-World Examples

### API Client with Retry Logic

\`\`\`javascript
class ApiClient {
  constructor(baseURL) {
    this.baseURL = baseURL;
  }

  async request(endpoint, options = {}) {
    const url = \`\${this.baseURL}\${endpoint}\`;
    
    try {
      const response = await fetch(url, {
        headers: {
          'Content-Type': 'application/json',
          ...options.headers
        },
        ...options
      });

      if (!response.ok) {
        throw new Error(\`HTTP error! status: \${response.status}\`);
      }

      return await response.json();
    } catch (error) {
      console.error('API request failed:', error);
      throw error;
    }
  }

  async get(endpoint) {
    return this.request(endpoint, { method: 'GET' });
  }

  async post(endpoint, data) {
    return this.request(endpoint, {
      method: 'POST',
      body: JSON.stringify(data)
    });
  }
}
\`\`\`

## Best Practices

1. **Always use try-catch blocks**
2. **Handle errors appropriately**
3. **Use Promise.all() for parallel operations**
4. **Avoid mixing async/await with .then()**
5. **Consider using async utilities for common patterns**

## Conclusion

Async/await makes asynchronous JavaScript more readable and maintainable. By following best practices and understanding the underlying promise mechanics, you can write robust asynchronous code.
      `,
      author: "Partho Protim Sarkar",
      date: "2024-01-10",
      readTime: "12 min read",
      category: "javascript",
      tags: ["JavaScript", "Async/Await", "Promises", "ES6+"],
      image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&h=400&fit=crop",
      views: 2156,
      likes: 156,
      featured: false
    }
  ];

  const blog = blogs.find(b => b.id === parseInt(id));

  if (!blog) {
    return (
      <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Blog Post Not Found</h1>
          <p className="text-gray-400 mb-6">The blog post you're looking for doesn't exist.</p>
          <Link
            href="/blog"
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg transition-colors duration-200"
          >
            Back to Blog
          </Link>
        </div>
      </div>
    );
  }

  const handleShare = async (platform) => {
    const url = window.location.href;
    const title = blog.title;
    
    let shareUrl = '';
    
    switch (platform) {
      case 'twitter':
        shareUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url)}`;
        break;
      case 'linkedin':
        shareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`;
        break;
      case 'facebook':
        shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`;
        break;
      case 'copy':
        await navigator.clipboard.writeText(url);
        alert('Link copied to clipboard!');
        return;
      default:
        return;
    }
    
    window.open(shareUrl, '_blank', 'width=600,height=400');
  };

  const handleLike = () => {
    setIsLiked(!isLiked);
    setLikes(prev => isLiked ? prev - 1 : prev + 1);
  };

  const handleBookmark = () => {
    setIsBookmarked(!isBookmarked);
  };

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Header */}
      <motion.div 
        className="bg-gray-800 border-b border-gray-700"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="container-custom py-6">
          <div className="flex items-center justify-between">
            <motion.button
              onClick={() => router.back()}
              className="flex items-center space-x-2 text-blue-400 hover:text-blue-300 transition-colors duration-200"
              whileHover={{ x: -5 }}
              transition={{ duration: 0.2 }}
            >
              <FaArrowLeft size={16} />
              <span>Back</span>
            </motion.button>
            <div className="text-center">
              <h1 className="text-2xl font-bold text-white">Blog Post</h1>
            </div>
            <div className="w-32"></div>
          </div>
        </div>
      </motion.div>

      <div className="container-custom py-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-4xl mx-auto"
        >
          {/* Hero Section */}
          <motion.div variants={itemVariants} className="mb-8">
            <div className="relative">
              <img
                src={blog.image}
                alt={blog.title}
                className="w-full h-64 md:h-80 object-cover rounded-lg"
              />
              {blog.featured && (
                <div className="absolute top-4 right-4 bg-blue-600 text-white px-3 py-1 rounded text-sm font-medium">
                  Featured
                </div>
              )}
            </div>
          </motion.div>

          {/* Article Header */}
          <motion.div variants={itemVariants} className="mb-8">
            <div className="flex items-center text-gray-400 text-sm mb-4">
              <FaCalendarAlt className="mr-2" />
              <span>{new Date(blog.date).toLocaleDateString()}</span>
              <span className="mx-2">•</span>
              <FaClock className="mr-2" />
              <span>{blog.readTime}</span>
              <span className="mx-2">•</span>
              <FaUser className="mr-2" />
              <span>{blog.author}</span>
            </div>

            <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">
              {blog.title}
            </h1>

            <p className="text-xl text-gray-300 mb-6">
              {blog.excerpt}
            </p>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 mb-6">
              {blog.tags.map((tag, index) => (
                <span
                  key={index}
                  className="px-3 py-1 bg-blue-500/20 text-blue-300 text-sm rounded-full border border-blue-500/30"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Stats and Actions */}
            <div className="flex items-center justify-between py-4 border-t border-gray-700">
              <div className="flex items-center space-x-6 text-sm text-gray-400">
                <span className="flex items-center">
                  <FaEye className="mr-2" />
                  {blog.views} views
                </span>
                <span className="flex items-center">
                  <FaHeart className="mr-2" />
                  {blog.likes + likes} likes
                </span>
              </div>
              
              <div className="flex items-center space-x-2">
                <motion.button
                  onClick={handleLike}
                  className={`p-2 rounded-full transition-colors duration-200 ${
                    isLiked 
                      ? 'text-red-400 bg-red-500/20' 
                      : 'text-gray-400 hover:text-red-400'
                  }`}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <FaHeart size={18} />
                </motion.button>
                
                <motion.button
                  onClick={handleBookmark}
                  className={`p-2 rounded-full transition-colors duration-200 ${
                    isBookmarked 
                      ? 'text-yellow-400 bg-yellow-500/20' 
                      : 'text-gray-400 hover:text-yellow-400'
                  }`}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <FaBookmark size={18} />
                </motion.button>

                <div className="relative group">
                  <motion.button
                    className="p-2 text-gray-400 hover:text-blue-400 transition-colors duration-200"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <FaShare size={18} />
                  </motion.button>
                  
                  {/* Share Dropdown */}
                  <div className="absolute right-0 top-full mt-2 bg-gray-800 border border-gray-700 rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-10">
                    <div className="p-2 space-y-1">
                      <button
                        onClick={() => handleShare('twitter')}
                        className="flex items-center w-full px-3 py-2 text-sm text-gray-300 hover:text-blue-400 hover:bg-gray-700 rounded transition-colors duration-200"
                      >
                        <FaTwitter className="mr-2" />
                        Twitter
                      </button>
                      <button
                        onClick={() => handleShare('linkedin')}
                        className="flex items-center w-full px-3 py-2 text-sm text-gray-300 hover:text-blue-400 hover:bg-gray-700 rounded transition-colors duration-200"
                      >
                        <FaLinkedin className="mr-2" />
                        LinkedIn
                      </button>
                      <button
                        onClick={() => handleShare('facebook')}
                        className="flex items-center w-full px-3 py-2 text-sm text-gray-300 hover:text-blue-400 hover:bg-gray-700 rounded transition-colors duration-200"
                      >
                        <FaFacebook className="mr-2" />
                        Facebook
                      </button>
                      <button
                        onClick={() => handleShare('copy')}
                        className="flex items-center w-full px-3 py-2 text-sm text-gray-300 hover:text-blue-400 hover:bg-gray-700 rounded transition-colors duration-200"
                      >
                        <FaCopy className="mr-2" />
                        Copy Link
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Article Content */}
          <motion.div 
            variants={itemVariants}
            className="prose prose-invert prose-lg max-w-none"
          >
            <div 
              className="text-gray-300 leading-relaxed"
              dangerouslySetInnerHTML={{ 
                __html: blog.content
                  .split('\n')
                  .map(line => {
                    if (line.startsWith('# ')) {
                      return `<h1 class="text-3xl font-bold text-white mt-8 mb-4">${line.slice(2)}</h1>`;
                    }
                    if (line.startsWith('## ')) {
                      return `<h2 class="text-2xl font-bold text-white mt-6 mb-3">${line.slice(3)}</h2>`;
                    }
                    if (line.startsWith('### ')) {
                      return `<h3 class="text-xl font-bold text-white mt-4 mb-2">${line.slice(4)}</h3>`;
                    }
                    if (line.startsWith('```')) {
                      return `<pre class="bg-gray-800 p-4 rounded-lg overflow-x-auto my-4"><code class="text-green-400">`;
                    }
                    if (line === '```') {
                      return `</code></pre>`;
                    }
                    if (line.startsWith('`') && line.endsWith('`')) {
                      return `<code class="bg-gray-800 px-2 py-1 rounded text-green-400">${line.slice(1, -1)}</code>`;
                    }
                    if (line.trim() === '') {
                      return '<br>';
                    }
                    return `<p class="mb-4">${line}</p>`;
                  })
                  .join('')
              }}
            />
          </motion.div>

          {/* Author Section */}
          <motion.div 
            variants={itemVariants}
            className="mt-12 p-6 bg-gray-800 rounded-lg border border-gray-700"
          >
            <h3 className="text-xl font-bold text-white mb-4">About the Author</h3>
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center text-white font-bold">
                PS
              </div>
              <div>
                <h4 className="text-white font-semibold">{blog.author}</h4>
                <p className="text-gray-400 text-sm">
                  Software Engineer with expertise in React, JavaScript, and modern web development.
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default BlogPost; 