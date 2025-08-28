import React, {useState, useEffect, useRef} from 'react';
import { useNavigate } from 'react-router-dom';
import { useToast } from "../context/ToastContext.tsx";
import { createBlog } from "../api/api.ts";
import Navbar from "../src/components/Navbar.tsx";
import { BlogRequestModel } from "../models/BlogRequestModel.ts";
import { CreateBlogResponseModel } from "../models/CreateBlogResponseModel.ts";
import { SHA256 } from 'crypto-js';
import { storage } from '../src/utils/storage';

const SubmitBlog = () => {
  const [blogData, setBlogData] = useState<BlogRequestModel>(
    new BlogRequestModel({ title: '', image: null, content: '', author: '' })
  );

  const [isLoading, setIsLoading] = useState(false);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const showToast = useToast();
  const navigate = useNavigate();


  // chekc if user logged in
  useEffect(() => {
    const token = storage.get<string>('access_token');
    if (!token) {
      showToast('Please log in to submit a blog post.', 'error');
      navigate('/auth');
    }
  }, [navigate, showToast]);


  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setBlogData({ ...blogData, image: file });
      
      // Create preview URL
      const reader = new FileReader();
      reader.onload = (e) => {
        setImagePreview(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };


  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // const blogModel = new BlogRequestModel(blogData);
    const { title, image, content, author } = blogData;
    
    if (!title || !content || !author) {
      showToast('Please fill in all required fields.', 'error');
      return;
    }

    setIsLoading(true);

    try {
      // Create FormData for multipart upload
      const formData = new FormData();
      formData.append('title', title);
      formData.append('content', content);
      formData.append('author', author);
      
      const key = (import.meta as any).env.API_HANDSHAKE_KEY;
      const hash = SHA256(key).toString();
      formData.append('hash', hash);

      try {
        console.log('handshake key:', key);
        console.log('computed hash:', hash);
        const formEntries: Record<string, any> = {};
        formData.forEach((value, key) => {
          if (value instanceof File) {
            formEntries[key] = { name: value.name, size: value.size, type: value.type };
          } else {
            formEntries[key] = value;
          }
        });
        console.log('formData entries:', formEntries);
      } catch (e) {
        console.warn('Error logging formData', e);
      }

      if (image) {
        formData.append('image', image);
      }

      const res = await createBlog(formData); // AxiosResponse<CreateBlogResponseModel>
      const response = new CreateBlogResponseModel(res.data);
      console.log(response);
      showToast('Blog post submitted successfully!', 'success');
      // console.log('Blog submission response:', response);
      setBlogData(new BlogRequestModel({ title: '', image: null, content: '', author: '' }));
      setImagePreview(null);
      navigate('/');
    } catch (error: any) {
      console.error('Submit blog error:', error);
      console.error('Error response:', error.response?.data);
      console.error('Error status:', error.response?.status);
      console.error('Error headers:', error.response?.headers);
      
      if (error.response?.status === 403) {
        showToast('Authentication failed. Please log in again.', 'error');
        navigate('/auth');
      } else {
        showToast('Failed to submit blog post. Please try again.', 'error');
      }
    } finally {
        setIsLoading(false);
      }
    }


  return (
    <div className="min-h-screen bg-black">
      <Navbar />
      
      <div className="pt-24 pb-8 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="bg-neutral-900 p-8 rounded-xl shadow-lg">
            <h1 className="text-3xl font-bold text-white mb-8 text-center">
              Submit a New Blog Post
            </h1>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="title" className="block text-white text-sm font-medium mb-2">Title</label>
                <input
                  type="text"
                  id="title"
                  placeholder="Title"
                  className="w-full p-3 rounded-lg bg-neutral-800 text-white border border-neutral-700 focus:border-pink-500 focus:outline-none"
                  value={blogData.title}
                  onChange={e => setBlogData({ ...blogData, title: e.target.value })}
                  disabled={isLoading}
                  required
                />
              </div>

              <div>
                <label htmlFor="author" className="block text-white text-sm font-medium mb-2">Author</label>
                <input
                  type="text"
                  id="author"
                  placeholder="Author"
                  className="w-full p-3 rounded-lg bg-neutral-800 text-white border border-neutral-700 focus:border-pink-500 focus:outline-none"
                  value={blogData.author}
                  onChange={e => setBlogData({ ...blogData, author: e.target.value })}
                  disabled={isLoading}
                  required
                />
              </div>

              <div>
                <label htmlFor="image" className="block text-white text-sm font-medium mb-2">Image (Optional)</label>
                <div className="border-1 border-neutral-700 bg-neutral-800 rounded-lg p-3">
                  <input
                    type="file"
                    id="image"
                    accept="image/*"
                    onChange={handleImageChange}
                    className="hidden"
                    disabled={isLoading}
                  />
                  <label htmlFor="image" className="cursor-pointer">
                    {imagePreview ? (
                      <div className="">
                        <img
                          src={imagePreview}
                          alt="Preview"
                          className="max-w-full object-cover rounded-lg mx-auto"
                        />
                      </div>
                    ) : (
                      <div className="">
                        <div>
                          <p className="grey-text font-medium">Upload an image</p>
                        </div>
                      </div>
                    )}
                  </label>
                </div>
              </div>

              <div>
                <label htmlFor="content" className="block text-white text-sm font-medium mb-2">Content</label>
                <textarea
                  id="content"
                  placeholder="Content"
                  rows={12}
                  className="w-full p-3 rounded-lg bg-neutral-800 text-white border border-neutral-700 focus:border-pink-500 focus:outline-none resize-vertical"
                  value={blogData.content}
                  onChange={e => setBlogData({ ...blogData, content: e.target.value })}
                  disabled={isLoading}
                  required
                />
              </div>

              <div className="flex gap-4 pt-4">
                <button
                  type="submit"
                  disabled={isLoading}
                  className={`flex-1 py-3 px-6 rounded-lg font-medium transition-all duration-200 ${
                    isLoading
                      ? 'bg-neutral-700 text-neutral-400 cursor-not-allowed'
                      : 'pink-background text-white hover:bg-pink-600'
                  }`}
                >
                  {isLoading ? 'Submitting...' : 'Submit Blog Post'}
                </button>
                
                <button
                  type="button"
                  onClick={() => navigate('/')}
                  disabled={isLoading}
                  className="flex-1 py-3 px-6 rounded-lg font-medium border border-neutral-700 text-white hover:bg-neutral-800 transition-all duration-200"
                >
                  Cancel
                </button>
              </div>
            </form>

          </div>
        </div>
      </div>
    </div>
  );
};

export default SubmitBlog; 