import { Request, Response } from 'express';
import pool from '../config/db';

export async function createProject(req: Request, res: Response) {
  const { name, description } = req.body;
  try {
    const r = await pool.query('INSERT INTO projects (name,description,created_by) VALUES ($1,$2,$3) RETURNING *', [name, description, req.user.id]);
    res.json(r.rows[0]);
  } catch (err:any) { res.status(500).json({ message: err.message }); }
}

export async function listProjects(req: Request, res: Response) {
  try {
    const r = await pool.query('SELECT p.*, u.name as owner_name FROM projects p LEFT JOIN users u ON p.created_by=u.id');
    res.json(r.rows);
  } catch (err:any) { res.status(500).json({ message: err.message }); }
}

export async function addMember(req: Request, res: Response) {
  const projectId = req.params.id;
  const { userId, role } = req.body;
  try {
    await pool.query('INSERT INTO project_members (project_id,user_id,role) VALUES ($1,$2,$3) ON CONFLICT DO NOTHING', [projectId, userId, role || 'reviewer']);
    res.json({ ok: true });
  } catch (err:any) { res.status(500).json({ message: err.message }); }
}

export async function removeMember(req: Request, res: Response) {
  const { id, userId } = req.params;
  try {
    await pool.query('DELETE FROM project_members WHERE project_id=$1 AND user_id=$2', [id, userId]);
    res.json({ ok: true });
  } catch (err:any) { res.status(500).json({ message: err.message }); }
}
