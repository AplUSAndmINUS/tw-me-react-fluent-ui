import { BlobServiceClient } from '@azure/storage-blob';
import dotenv from 'dotenv';
import * as fs from 'fs';
import * as path from 'path';

// Load environment variables
dotenv.config();

const config = {
  connectionString: process.env.AZURE_STORAGE_CONNECTION_STRING!,
  containerName:
    process.env.NODE_ENV === 'development'
      ? process.env.BLOG_IMAGES_CONTAINER_DEV!
      : process.env.BLOG_IMAGES_CONTAINER!,
  imagesFolder: path.join(__dirname, '../assets/images'), // Adjust this path to your images location
};

// Validate config
if (!config.connectionString || !config.containerName) {
  throw new Error('Missing required environment variables');
}

async function testConnection() {
  try {
    console.log('Testing connection...');
    const blobServiceClient = BlobServiceClient.fromConnectionString(
      config.connectionString
    );
    const containerClient = blobServiceClient.getContainerClient(
      config.containerName
    );
    await containerClient.createIfNotExists();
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

async function uploadBlogImages() {
  try {
    // Connect to Azure Blob Storage
    console.log(`Connecting to blob container: ${config.containerName}...`);
    const blobServiceClient = BlobServiceClient.fromConnectionString(
      config.connectionString
    );
    const containerClient = blobServiceClient.getContainerClient(
      config.containerName
    );
    console.log('Connected successfully to Azure Blob Storage');

    // Ensure the images folder exists
    if (!fs.existsSync(config.imagesFolder)) {
      throw new Error(`Images folder not found: ${config.imagesFolder}`);
    }

    // Get list of all image files
    const files = fs.readdirSync(config.imagesFolder).filter((file) => {
      const ext = path.extname(file).toLowerCase();
      return ['.jpg', '.jpeg', '.png', '.gif', '.webp'].includes(ext);
    });

    console.log(`Found ${files.length} images to upload`);

    // Clear existing blobs
    console.log('Clearing existing images...');
    for await (const blob of containerClient.listBlobsFlat()) {
      await containerClient.deleteBlob(blob.name);
    }
    console.log(`Cleared existing images from ${config.containerName}`);

    // Upload each file
    console.log(`Uploading ${files.length} images...`);
    for (const file of files) {
      const startTime = Date.now();
      const filePath = path.join(config.imagesFolder, file);

      try {
        // Create blob client for upload
        const blobClient = containerClient.getBlockBlobClient(file);

        // Upload file
        await blobClient.uploadFile(filePath, {
          blobHTTPHeaders: {
            blobContentType: `image/${path.extname(file).slice(1)}`,
          },
        });

        const endTime = Date.now();
        console.log(`Uploaded image: ${file}`);
        console.log(`Operation took: ${endTime - startTime}ms`);

        // Small delay between operations
        await new Promise((resolve) => setTimeout(resolve, 100));
      } catch (error) {
        console.error(`Error uploading image ${file}:`, error);
        throw error;
      }
    }

    console.log(
      `Successfully uploaded all ${files.length} images to ${config.containerName}`
    );
    process.exit(0);
  } catch (error) {
    console.error('Error uploading blog images:', error);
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
    await uploadBlogImages();
  } catch (error) {
    console.error('Failed to execute script:', error);
    if (error instanceof Error) {
      console.error('Error details:', error.message);
    }
    process.exit(1);
  }
})();
