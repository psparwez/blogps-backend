/**
 * @copyright 2025 psparwez
 * @license Apache-2.0
 */

/**
 * Node modules
 */
import DOMPurify from 'dompurify';
import { JSDOM } from 'jsdom';

/**
 * Custom modules
 */
import { logger } from '@/lib/winston';

/**
 * Models
 */

import Comment from '@/models/comment';

/**
 * Types
 */
import type { Request, Response } from 'express';
import type { IComment } from '@/models/comment';

type CommentData = Pick<IComment, 'content'>;

const window = new JSDOM('').window;
const purify = DOMPurify(window);

const replyToComment = async (req: Request, res: Response): Promise<void> => {
  const { content } = req.body as CommentData;
  const userId = req.userId;
  const { commentId } = req.params;

  try {
    const parentComment = await Comment.findById(commentId).select('blogId');

    if (!parentComment) {
      res.status(404).json({
        code: 'NotFound',
        message: 'Parent comment not found',
      });
      return;
    }

    const cleanContent = purify.sanitize(content);

    const newReply = await Comment.create({
      blogId: parentComment.blogId,
      content: cleanContent,
      userId,
      parentId: commentId,
    });

    logger.info('New reply created', newReply);

    res.status(201).json({
      reply: newReply,
    });
  } catch (error) {
    res.status(500).json({
      code: 'Server Error',
      message: 'Internal server error',
      error,
    });
    logger.error('Error during replying to comment', error);
  }
};

export default replyToComment;
