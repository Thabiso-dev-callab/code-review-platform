import { Request, Response } from 'express';
import pool from '../config/db';
import { io } from '../utils/socket';

export async function addComment(req: Request, res: Response) {
  const submissionId = req.params.submissionId;
  const { line_number, content } = req.body;
  try {
    const r = await pool.query('INSERT INTO comments (submission_id, author_id, line_number, content) VALUES ($1,$2,$3,$4) RETURNING *', [submissionId, req.user.id, line_number, content]);
    const comment = r.rows[0];
    // emit socket
    try { io.to(submissionId).emit('comment_added', comment); } catch {}
    res.json(comment);
  } catch (err:any) { res.status(500).json({ message: err.message }); }
}

export async function listComments(req: Request, res: Response) {
  const submissionId = req.params.submissionId;
  try {
    const r = await pool.query('SELECT c.*, u.name as author_name FROM comments c LEFT JOIN users u ON c.author_id=u.id WHERE c.submission_id=$1 ORDER BY created_at', [submissionId]);
    res.json(r.rows);
  } catch (err:any) { res.status(500).json({ message: err.message }); }
}

export async function updateComment(req: Request, res: Response) {
  const id = req.params.id;
  const { content } = req.body;
  try {
    const r = await pool.query('UPDATE comments SET content=$1 WHERE id=$2 RETURNING *', [content, id]);
    res.json(r.rows[0]);
  } catch (err:any) { res.status(500).json({ message: err.message }); }
}

export async function deleteComment(req: Request, res: Response) {
  const id = req.params.id;
  try {
    await pool.query('DELETE FROM comments WHERE id=$1', [id]);
    res.json({ ok: true });
  } catch (err:any) { res.status(500).json({ message: err.message }); }
}
