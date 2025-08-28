import axios from "axios";
import { SHA256 } from 'crypto-js';
import { LoginRequestModel } from "../models/LoginRequestModel.ts";
import { SignupRequestModel } from "../models/SignupRequestModel.ts";
import { BlogResponseModel} from "../models/BlogResponseModel.ts";
import { SingleBlogModel } from "../models/SingleBlogModel.ts";
import { CreateBlogResponseModel } from "../models/CreateBlogResponseModel.ts";
import { storage } from "../src/utils/storage";

const api = axios.create({
  baseURL: 'http://127.0.0.1:8000/api',
  headers: {
    'Accept': 'application/json',
  },
});

api.interceptors.request.use(
  (config) => {
    // const token = localStorage.getItem('access_token');
    const token = storage.get<string>('access_token');
    if (token) {
      const cleanToken = token.replace(/^"|"$/g, '');
      config.headers['Authorization'] = `Bearer ${cleanToken}`;
    }

    try {
      const { method, url, headers, data } = config as any;
      if (data instanceof FormData) {
        const formEntries: Record<string, any> = {};
        data.forEach((value: any, key: string) => {
          if (value instanceof File) {
            formEntries[key] = { name: value.name, size: value.size, type: value.type };
          } else {
            formEntries[key] = value;
          }
        });
        console.log('[REQUEST]', method?.toUpperCase?.(), url, { headers, formData: formEntries });
      } else {
        console.log('[REQUEST]', method?.toUpperCase?.(), url, { headers, data });
      }
    } catch (e) {
      console.warn('[REQUEST LOGGING ERROR]', e);
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Handle 401s by redirecting to login
api.interceptors.response.use(
  response => response,
  (error) => Promise.reject(error)
);

const key = (import.meta as any).env.API_HANDSHAKE_KEY;
const hash = SHA256(key).toString();

export const fetchBlogs = async (page=1) => {
  const response = await api.get<BlogResponseModel>(`/blog`, {
    params: { page, hash }
  });
  const mappedResponse = new BlogResponseModel(response.data);
  return mappedResponse;
};

export const fetchBlogByID = async (id: string, signal?: AbortSignal): Promise<SingleBlogModel> => {
  const response = await api.get(`/blog/${id}` as string, { params: { hash }, signal });
  return new SingleBlogModel(response.data);
};

export const createBlog = async (blogData: any) => {
  return await api.post<CreateBlogResponseModel>('/blog', blogData);
};

// auth endpoints
export const registerUser = async (signup: SignupRequestModel) => {
  const { name, email, password } = signup;
  return await api.post('/register', { name, email, password, hash });
};

export const loginUser = async (login: LoginRequestModel) => {
  const { email, password } = login;
  return await api.post('/login', { email, password, hash });
};

export const verifyOtp = async (email: string, otp: string) => {
  return await api.post('/verifyOTP', { email, otp });
};