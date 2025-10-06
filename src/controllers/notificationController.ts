import { Request, Response } from 'express';
import pool from '../config/db';

export async function listNotifications(req: Request, res: Response) {
  try {
    const r = await pool.query('SELECT * FROM notifications WHERE user_id=$1 ORDER BY created_at DESC', [req.user.id]);
    res.json(r.rows);
  } catch (err:any) { res.status(500).json({ message: err.message }); }
}
