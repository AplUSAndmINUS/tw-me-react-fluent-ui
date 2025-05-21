import { BlobServiceClient } from '@azure/storage-blob';
import axios from 'axios';
import dotenv from 'dotenv';
import * as fs from 'fs';
import * as path from 'path';

// Load environment variables
dotenv.config();

interface BlogImage {
  filename: string;
  url: string;
  description: string;
}

// Sample images for blog posts using Picsum Photos
const blogImages: BlogImage[] = [
  {
    filename: 'sample-blog-post.jpg',
    url: 'https://picsum.photos/seed/tech1/800/600',
    description: 'Tech blog concept image',
  },
  {
    filename: 'blog-post-two.jpg',
    url: 'https://picsum.photos/seed/abstract1/800/600',
    description: 'Abstract thinking concept',
  },
  {
    filename: 'number-three-blog.jpg',
    url: 'https://picsum.photos/seed/growth1/800/600',
    description: 'Personal growth concept',
  },
  {
    filename: 'music-blog.jpg',
    url: 'https://picsum.photos/seed/music1/800/600',
    description: 'Music themed image',
  },
  {
    filename: 'azure-migration-cover.jpg',
    url: 'https://picsum.photos/seed/cloud1/800/600',
    description: 'Cloud migration concept',
  },
  {
    filename: 'fluent-ui-components.jpg',
    url: 'https://picsum.photos/seed/ui1/800/600',
    description: 'UI design concept',
  },
  {
    filename: 'typescript-patterns.jpg',
    url: 'https://picsum.photos/seed/code1/800/600',
    description: 'Programming concept',
  },
];

const config = {
  connectionString: process.env.AZURE_STORAGE_CONNECTION_STRING!,
  containerName:
    process.env.NODE_ENV === 'development'
      ? process.env.BLOG_IMAGES_CONTAINER_DEV!
      : process.env.BLOG_IMAGES_CONTAINER!,
  tempFolder: path.join(__dirname, 'temp'), // Temporary folder for downloaded images
};

// Validate config
if (!config.connectionString || !config.containerName) {
  throw new Error('Missing required environment variables');
}

async function setupTempDirectory() {
  if (!fs.existsSync(config.tempFolder)) {
    fs.mkdirSync(config.tempFolder, { recursive: true });
  }
}

async function downloadImage(image: BlogImage): Promise<string> {
  const filePath = path.join(config.tempFolder, image.filename);
  const response = await axios({
    url: image.url,
    method: 'GET',
    responseType: 'arraybuffer',
    timeout: 5000, // 5 second timeout
  });
  fs.writeFileSync(filePath, response.data);
  return filePath;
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

    // Set up temporary directory for downloads
    await setupTempDirectory();

    // Clear existing blobs
    console.log('Clearing existing images...');
    for await (const blob of containerClient.listBlobsFlat()) {
      await containerClient.deleteBlob(blob.name);
    }
    console.log(`Cleared existing images from ${config.containerName}`);

    // Download and upload each image
    console.log(`Processing ${blogImages.length} images...`);
    const uploadedUrls: { [key: string]: string } = {};

    for (const image of blogImages) {
      const startTime = Date.now();
      console.log(`Downloading ${image.filename}...`);

      try {
        // Download the image
        const filePath = await downloadImage(image);

        // Create blob client for upload
        const blobClient = containerClient.getBlockBlobClient(image.filename);

        // Upload file
        await blobClient.uploadFile(filePath, {
          blobHTTPHeaders: {
            blobContentType: 'image/jpeg',
          },
        });

        // Store the URL
        uploadedUrls[image.filename] = blobClient.url;

        const endTime = Date.now();
        console.log(`Uploaded image: ${image.filename}`);
        console.log(`Operation took: ${endTime - startTime}ms`);

        // Clean up temporary file
        fs.unlinkSync(filePath);

        // Small delay between operations
        await new Promise((resolve) => setTimeout(resolve, 500));
      } catch (error) {
        console.error(`Error processing image ${image.filename}:`, error);
        throw error;
      }
    }

    // Clean up temp directory
    fs.rmdirSync(config.tempFolder, { recursive: true });

    console.log('\nUploaded image URLs:');
    for (const [filename, url] of Object.entries(uploadedUrls)) {
      console.log(`${filename}: ${url}`);
    }

    console.log(
      `\nSuccessfully uploaded all ${blogImages.length} images to ${config.containerName}`
    );
    process.exit(0);
  } catch (error) {
    console.error('Error uploading blog images:', error);
    if (error instanceof Error) {
      console.error('Error details:', error.message);
    }
    // Clean up temp directory in case of error
    if (fs.existsSync(config.tempFolder)) {
      fs.rmdirSync(config.tempFolder, { recursive: true });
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
