import React, { useEffect, useState } from 'react';
import { fetchBlogs } from "../api/api.ts";
import { BlogResponseModel } from "../models/BlogResponseModel.ts";
import { SingleBlogModel } from "../models/SingleBlogModel.ts";
import { Link } from "react-router-dom";

// to be removed once the BlogModel is implemented
/*
interface Blog {
  id?: string | number;
  title: string;
  author?: string;
  description?: string;
  image?: string;
}
*/

const MainPage = () => {
  const [blogs, setBlogs] = useState<SingleBlogModel[]>([]); // <SingleBlogModel[]>
  const [page, setPage] = useState<number>(1);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [totalPages, setTotalPages] = useState<number>(1);

  useEffect(() => {
    console.log("test :", blogs);
  }, [blogs]);

  useEffect(() => {
    const loadBlogs = async () => {
      setLoading(true);
      setError(null);
      try {
        const response: BlogResponseModel = await fetchBlogs(page);
        setBlogs(response.data);
        setTotalPages(response.total_pages);
      } catch (error) {
        console.error('Failed to fetch blogs:', error);
        setError('Failed to load blogs. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    loadBlogs();

  }, [page]);

  if (loading && blogs?.length===0) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="text-white text-xl">Loading blogs...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="text-red-500 text-xl">{error}</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black">
      <div className="container mx-auto px-4 py-8">
        {blogs?.length===0 && !loading ? (
          <div className="text-center text-white text-xl">No blogs found.</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogs?.map((blog) => (
              <div
                 key={blog.id}
                 className="dark-grey-background overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300"
              >
                 {blog.image && (
                   <div className="h-48 overflow-hidden">
                     <img
                       src={blog.image}
                       alt={blog.title}
                       className="w-full h-full object-cover"
                       onError={(e) => {
                         console.error('Error loading image:', blog.image);
                         (e.target as HTMLImageElement).style.display = 'none';
                       }}
                       loading="lazy"
                     />
                   </div>
                 )}

                 <div className="p-6">
                   <h3 className="text-xl font-semibold text-white mb-3 line-clamp-2">{blog.title}</h3>
                   <p className="text-gray-300 mb-4 line-clamp-3">{blog.content ? blog.content.substring(0, 150) + '...' : ''}</p>

                   <div className="flex justify-between items-center">
                     <span className="text-gray-400 text-sm">{blog.author}</span>

                     <Link
                       to={`/blog/${blog.id}`}
                       className="pink-background hover:bg-pink-700 text-white px-4 py-2 rounded-lg transition-colors duration-200"
                     >
                       Read More
                     </Link>

                   </div>
                 </div>

               </div>
             ))}
          </div>
        )}

        {blogs.length>0 && (
          <div className="flex justify-center mt-12">
            <div className="flex space-x-4 bg-neutral-800 rounded-3xl px-4 py-2">

              <button
                onClick={() => setPage(prev => Math.max(1, prev - 1))}
                disabled={page === 1}
                className="disabled:cursor-not-allowed text-white px-6 py-2 transition-colors duration-200"
              >
                Previous
              </button>

              <button
                className="disabled:cursor-not-allowed text-white flex items-center px-3"
                disabled={page === 1}
                onClick={() => setPage(page-1)}
              >
                {page-1}
              </button>

              <span className="text-white flex items-center px-3 pink-background rounded-lg">
                {page}
              </span>

              <button
                className="disabled:cursor-not-allowed text-white flex items-center px-3"
                onClick={() => setPage(page+1)}
                disabled={page >= totalPages}
              >
                {page+1}
              </button>

              <button
                onClick={() => setPage(prev => prev + 1)}
                className="disabled:cursor-not-allowed text-white px-6 py-2 transition-colors duration-200"
                disabled={page >= totalPages}
              >
                Next
              </button>

            </div>
           </div>
         )}

       </div>
     </div>

  );
};

export default MainPage;