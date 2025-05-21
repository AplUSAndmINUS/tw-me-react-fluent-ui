import { MongoClient } from 'mongodb';
import { BLOG_POSTS } from '../services/constants/data-blog';
import dotenv from 'dotenv';

dotenv.config();

// Get the connection string from environment variable
const connectionString = process.env.COSMOS_DB_CONNECTION_STRING;

if (!connectionString) {
  console.error('Please set the COSMOS_DB_CONNECTION_STRING environment variable');
  process.exit(1);
}

async function uploadBlogPosts() {
  try {
    // Connect to MongoDB
    const client = new MongoClient(connectionString);
    await client.connect();
    console.log('Connected to MongoDB');

    // Get database and collections
    const database = client.db('TW-Website-CosmosDB');
    const blogCollection = database.collection('blog');
    const sampleDataCollection = database.collection('blog-sample-data');

    // Prepare blog posts by adding blogId for partitioning
    const postsToUpload = BLOG_POSTS.map(post => ({
      ...post,
      blogId: post.id // Add blogId field for partitioning
    }));

    // Clear existing data from both collections
    await blogCollection.deleteMany({});
    await sampleDataCollection.deleteMany({});
    console.log('Cleared existing blog posts from both collections');

    // Insert blog posts into both collections
    const resultBlog = await blogCollection.insertMany(postsToUpload);
    const resultSample = await sampleDataCollection.insertMany(postsToUpload);
    console.log(`Successfully uploaded ${resultBlog.insertedCount} blog posts to 'blog' collection`);
    console.log(`Successfully uploaded ${resultSample.insertedCount} blog posts to 'blog-sample-data' collection`);

    await client.close();
    console.log('Connection closed');
  } catch (error) {
    console.error('Error uploading blog posts:', error);
    process.exit(1);
  }
}

uploadBlogPosts();
