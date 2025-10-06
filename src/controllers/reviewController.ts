import pool from '../config/db';

export async function addReview(submissionId:string, reviewerId:string, action:string, comment?:string) {
  return await pool.query('INSERT INTO reviews (submission_id, reviewer_id, action, comment) VALUES ($1,$2,$3,$4) RETURNING *', [submissionId, reviewerId, action, comment]);
}
