// import mongoose, { Document, Schema } from 'mongoose';

// React.js model TS
export interface BlogPost {
  id: string;
  name: string;
  title: string;
  author: string;
  description: string;
  content: string;
  media: string;
  mediaDescription?: string;
  category: string;
  metadata: {
    tags: string[];
    views: number;
    likes: number;
  };
  comments: {
    user: string;
    comment: string;
    date: Date;
  }[];
  datePublished: Date;
  dateModified: Date;
}

// Comments implementation to be done later
export interface BlogPostComment {
  user: string;
  comment: string;
  date: Date;
}

export interface BlogImage {
  filename: string;
  url: string;
  description: string;
}

// Express.js model TS
// export interface BlogPostDocument extends Document {
//   id: string;
//   name: string;
//   author: string;
//   title: string;
//   description: string;
//   content: string;
//   media: string;
//   mediaDescription?: string;
//   metadata: {
//     tags: string[];
//     views: number;
//     likes: number;
//   };
//   datePublished: Date;
//   dateModified: Date;
//   category: string;
// }

// Mongoose model TS
// const blogPostSchema = new Schema<BlogPostDocument>({
//   name: { type: String, required: true },
//   author: { type: String, required: true },
//   title: { type: String, required: true },
//   description: { type: String, required: true },
//   content: { type: String, required: true },
//   media: { type: String, required: true },
//   mediaDescription: { type: String, required: false },
//   metadata: {
//     tags: { type: [String], required: true },
//     views: { type: Number, required: true },
//     likes: { type: Number, required: true },
//   },
//   datePublished: { type: Date, required: true },
//   dateModified: { type: Date, required: true },
//   category: { type: String, required: true },
// });

// // Specify the collection name
// export const BlogPostModel = mongoose.model<BlogPostDocument>(
//   'BlogPost',
//   blogPostSchema,
//   'blogPosts'
// );
