import axios from 'axios';

import { BlogPost } from '../types/model-blogpost.types';

const axiosInstance = axios.create({
  baseURL: 'http://localhost:9278/api/blog',
});

// Delete blog post using the passed-in id to the API using axios
export const dropBlogPost = async (id: string) => {
  try {
    const response = await axiosInstance.delete(`/delete/${id}`);
    return response.data;
  } catch (error) {
    throw new Error('Failed to delete blog post');
  }
};

// Fetch a single blog post from the API
export const fetchBlogPost = async (id: string): Promise<BlogPost> => {
  try {
    const response = await axiosInstance.get(`/post/${id}`);
    return response.data;
  } catch (error) {
    throw new Error('Failed to fetch blog post');
  }
};

// Fetch blog posts from the API
export const fetchBlogPosts = async (): Promise<BlogPost[]> => {
  try {
    const response = await axiosInstance.get('/');
    return response.data;
  } catch (error) {
    throw new Error('Failed to fetch blog posts');
  }
};

// Update (Patch) an existing blog post API
export const patchBlogPost = async (data: BlogPost): Promise<BlogPost> => {
  try {
    const response = await axiosInstance.patch(`/post/${data.id}`, data, {
      headers: {
        'Content-Type': 'application/json',
      },
    });
    return response.data;
  } catch (error) {
    throw new Error('Failed to update blog post');
  }
};

// Post a new blog post usingcreate-content page (forthcoming 10/19)
export const postBlogPost = async (data: BlogPost): Promise<BlogPost> => {
  try {
    // Check for duplicates based on the title
    const duplicateCheckResponse = await axiosInstance.get(`/`, {
      params: { title: data.title },
      headers: {
        'Content-Type': 'application/json',
      },
    });

    const existingPosts = duplicateCheckResponse.data;
    if (existingPosts.length > 0) {
      throw new Error('A blog post with the same title already exists');
    }

    // Proceed with the POST request
    const response = await axiosInstance.post('/post', data, {
      headers: {
        'Content-Type': 'application/json',
      },
    });

    return response.data;
  } catch (error) {
    throw new Error('Failed to put blog post');
  }
};
