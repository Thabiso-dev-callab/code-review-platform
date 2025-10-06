import { Request, Response } from 'express';
import pool from '../config/db';
import { io } from '../utils/socket';

export async function createSubmission(req: Request, res: Response) {
  const { project_id, title, content } = req.body;
  try {
    const r = await pool.query('INSERT INTO submissions (project_id, title, content, submitter_id) VALUES ($1,$2,$3,$4) RETURNING *', [project_id, title, content, req.user.id]);
    const submission = r.rows[0];
    // emit socket event to project room
    try { io.to(project_id).emit('submission_created', submission); } catch {}
    res.json(submission);
  } catch (err:any) { res.status(500).json({ message: err.message }); }
}

export async function listByProject(req: Request, res: Response) {
  const projectId = req.params.id;
  try {
    const r = await pool.query('SELECT * FROM submissions WHERE project_id=$1 ORDER BY created_at DESC', [projectId]);
    res.json(r.rows);
  } catch (err:any) { res.status(500).json({ message: err.message }); }
}

export async function getSubmission(req: Request, res: Response) {
  const id = req.params.id;
  try {
    const r = await pool.query('SELECT * FROM submissions WHERE id=$1', [id]);
    res.json(r.rows[0]);
  } catch (err:any) { res.status(500).json({ message: err.message }); }
}

export async function updateStatus(req: Request, res: Response) {
  const id = req.params.id;
  const { status } = req.body;
  try {
    const r = await pool.query('UPDATE submissions SET status=$1, updated_at=NOW() WHERE id=$2 RETURNING *', [status, id]);
    const updated = r.rows[0];
    // emit socket
    try { io.to(updated.project_id).emit('submission_updated', updated); } catch {}
    res.json(updated);
  } catch (err:any) { res.status(500).json({ message: err.message }); }
}

export async function deleteSubmission(req: Request, res: Response) {
  const id = req.params.id;
  try {
    await pool.query('DELETE FROM submissions WHERE id=$1', [id]);
    res.json({ ok: true });
  } catch (err:any) { res.status(500).json({ message: err.message }); }
}
