import { TableClient } from '@azure/data-tables';
import dotenv from 'dotenv';

import { BLOG_POSTS } from '../services/constants/data-blog';
// Load environment variables
dotenv.config();

const config = {
  connectionString: process.env.AZURE_STORAGE_CONNECTION_STRING!,
  tableName:
    process.env.NODE_ENV === 'development'
      ? process.env.BLOG_TABLE_NAME_DEV!
      : process.env.BLOG_TABLE_NAME!,
};

// Validate config
if (!config.connectionString || !config.tableName) {
  throw new Error('Missing required environment variables');
}

async function testConnection() {
  try {
    console.log('Testing connection...');
    const tableClient = TableClient.fromConnectionString(
      config.connectionString,
      config.tableName
    );
    await tableClient.createTable();
    console.log('Connection successful!');
  } catch (error) {
    if (error instanceof Error) {
      console.error('Connection test failed:', error.message);
    } else {
      console.error('Connection test failed:', error);
    }
    throw error;
  }
}

async function uploadBlogPosts() {
  try {
    // Connect to Azure Table Storage
    console.log(`Connecting to table: ${config.tableName}...`);
    const tableClient = TableClient.fromConnectionString(
      config.connectionString,
      config.tableName
    );
    console.log('Connected successfully to Azure Table Storage');

    // Clear existing data
    console.log('Clearing existing blog posts...');
    let entities = tableClient.listEntities();
    for await (const entity of entities) {
      if (entity.partitionKey && entity.rowKey) {
        await tableClient.deleteEntity(entity.partitionKey, entity.rowKey);
      }
    }
    console.log(`Cleared existing blog posts from ${config.tableName}`);

    // Prepare blog posts
    const postsToUpload = BLOG_POSTS.map((post) => ({
      partitionKey: post.category, // Using category as partition key for efficient queries
      rowKey: post.id, // Using post ID as row key
      name: post.name,
      title: post.title,
      author: post.author,
      description: post.description,
      content: post.content,
      media: post.media,
      mediaDescription: post.mediaDescription,
      commentsJson: JSON.stringify(post.comments), // Store comments as JSON string
      metadataJson: JSON.stringify(post.metadata), // Store metadata as JSON string
      datePublished: post.datePublished.toISOString(),
      dateModified: post.dateModified.toISOString(),
      category: post.category,
    }));

    console.log(`Uploading ${postsToUpload.length} documents one by one...`);

    for (const post of postsToUpload) {
      const startTime = Date.now();

      try {
        await tableClient.createEntity(post);
        const endTime = Date.now();

        console.log(`Uploaded document: ${post.rowKey}`);
        console.log(`Operation took: ${endTime - startTime}ms`);

        // Small delay between operations
        await new Promise((resolve) => setTimeout(resolve, 100));
      } catch (error) {
        console.error('Error uploading document:', error);
        throw error;
      }
    }

    console.log(
      `Successfully uploaded all ${postsToUpload.length} blog posts to ${config.tableName}`
    );
    process.exit(0);
  } catch (error) {
    console.error('Error uploading blog posts:', error);
    if (error instanceof Error) {
      console.error('Error details:', error.message);
    }
    process.exit(1);
  }
}

// Execute the script in an async IIFE to allow use of await
(async () => {
  try {
    // Test connection first
    await testConnection();

    // Only proceed with upload if connection test succeeds
    await uploadBlogPosts();
  } catch (error) {
    console.error('Failed to execute script:', error);
    if (error instanceof Error) {
      console.error('Error details:', error.message);
    }
    process.exit(1);
  }
})();
