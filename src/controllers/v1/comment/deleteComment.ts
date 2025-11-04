/**
 * @copyright 2025 psparwez
 * @license Apache-2.0
 */

/**
 * Custom Modules
 */
import { logger } from '@/lib/winston';

/**
 *  Models
 */
import Comment from '@/models/comment';
import Blog from '@/models/blog';
import User from '@/models/user';

/**
 *  Types
 */
import type { Request, Response } from 'express';

const deleteComment = async (req: Request, res: Response): Promise<void> => {
  const currentUserId = req.userId;
  const { commentId } = req.params;

  try {
    const comment = await Comment.findById(commentId)
      .select('userId blogId')
      .lean()
      .exec();

    const user = await User.findById(currentUserId)
      .select('role')
      .lean()
      .exec();

    const blog = await Blog.findById(comment?.blogId)
      .select('commentsCount')
      .exec();

    if (!blog) {
      res.status(404).json({
        code: 'NotFound',
        message: 'Blog not found',
      });
      return;
    }
    if (!comment) {
      res.status(404).json({
        code: 'NotFound',
        message: 'Comment not found',
      });
      return;
    }

    if (comment.userId !== currentUserId && user?.role !== 'admin') {
      res.status(403).json({
        code: 'AuthorizationError',
        message: 'Access denied, insufficient permissions',
      });

      logger.warn('A user tried to delete a comment without permission', {
        userId: currentUserId,
        comment,
      });
      return;
    }

    await Comment.deleteOne({ _id: commentId });

    logger.info('Comment deleted successfully', { commentId });

    await Blog.findByIdAndUpdate(comment.blogId, {
      $inc: { commentsCount: -1 },
    });

    logger.info('Blog comments count updated', {
      blogId: blog._id,
      commentsCount: blog.commentsCount,
    });

    res.sendStatus(204);
  } catch (error) {
    res.status(500).json({
      code: 'Server Error',
      message: 'Internal server error',
      error: error,
    });
    logger.error('Error while deleting comment', error);
  }
};

export default deleteComment;
