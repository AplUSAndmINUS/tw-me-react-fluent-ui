// import { body, validationResult } from 'express-validator';
// import { Request, Response, NextFunction } from 'express';

// export const validateBlogPost = [
//   body('id').notEmpty().withMessage('ID is required'),
//   body('name').notEmpty().withMessage('Name is required'),
//   body('author').notEmpty().withMessage('Author is required'),
//   body('title').notEmpty().withMessage('Title is required'),
//   body('description').notEmpty().withMessage('Description is required'),
//   body('content').notEmpty().withMessage('Content is required'),
//   body('media').notEmpty().withMessage('Media is required'),
//   body('category').notEmpty().withMessage('Category is required'),
//   (req: Request, res: Response, next: NextFunction) => {
//     const errors = validationResult(req);
//     if (!errors.isEmpty()) {
//       return res.status(400).json({ errors: errors.array() });
//     }
//     next();
//   },
// ];
