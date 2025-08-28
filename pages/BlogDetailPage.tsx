import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { fetchBlogByID } from '../api/api.ts';
import { SingleBlogModel } from "../models/SingleBlogModel.ts";

import Footer from "../src/components/Footer.tsx";
import Navbar from "../src/components/Navbar.tsx";

// import axios from "axios";


/*
interface Blog {
  id?: string | number;
  title: string;
  author?: string;
  content?: string;
  image?: string;
}
*/

const BlogDetailPage = () => {
  const {id} = useParams<{ id: string }>();
  const [blog, setBlog] = useState<SingleBlogModel | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    
    const loadBlog = async () => {
      setLoading(true);
      setError(null);

      try {
        const response: SingleBlogModel = await fetchBlogByID(Number(id), controller.signal);
        console.log('BlogDetailPage API response:', response);
        setBlog(response);
      } catch (err: any) {
        // dont set error if request was aborted (component unmounted)
        if (err.name !== 'AbortError') {
          setError('Failed to load blog. Please try again later.');
          console.log('Error loading blog:', err);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    if (id) loadBlog();

    // cleanup function to abort ongoing request when component unmounts or id changes
    return () => {
      console.log("Cleaning up BlogDetailPage...");
      controller.abort();
    };

  }, [id]);

  if (loading) return <div className="flex justify-center items-center min-h-screen text-white text-xl">Loading blog...</div>;
  if (!blog) return <div className="flex justify-center items-center min-h-screen text-white text-xl">Blog not found.</div>;

  return (
    <div className="min-h-screen bg-black">
      <Navbar/>

      <div className="container mx-auto px-4 py-8 pt-20">
        <div className="max-w-2xl mx-auto bg-neutral-900 rounded-lg shadow-lg p-8">
          {blog && blog.image && (
            <div className="mb-6 overflow-hidden rounded-lg">
              <img
                src={blog.image}
                alt={blog.title}
                className="w-full h-auto max-h-[500px] object-cover rounded-lg hover:scale-105 transition-transform duration-300"
                onError={(e) => {
                  console.error('Failed to load image:', blog.image);
                  e.currentTarget.style.display = 'none';
                }}
                loading="lazy"
                srcSet={`
                  ${blog.image}?w=400 400w,
                  ${blog.image}?w=800 800w,
                  ${blog.image}?w=1200 1200w
                `}
                sizes="(max-width: 640px) 100vw, 800px"
              />
            </div>
          )}
          <h1 className="text-3xl font-bold text-white mb-4">{blog.title}</h1>
          <div className="text-gray-400 mb-2">By {blog.author}</div>
          <div className="text-gray-200 whitespace-pre-line">{blog.content}</div>
        </div>
      </div>

      <Footer/>
    </div>
  );
};

export default BlogDetailPage;