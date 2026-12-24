import 'dotenv/config';
import pg from 'pg';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const { Pool } = pg;
const here = path.dirname(fileURLToPath(import.meta.url));
const backendDir = path.resolve(here, '..');
const dataDir = path.join(backendDir, 'data');
const readJson = (name) => {
  const file = path.join(dataDir, name);
  if (!fs.existsSync(file)) return [];
  const value = JSON.parse(fs.readFileSync(file, 'utf8'));
  if (!Array.isArray(value)) throw new Error(`${name} must contain a JSON array`);
  return value;
};
const required = process.env.DATABASE_URL;
if (!required) {
  console.error('DATABASE_URL is missing. Set it in backend/.env; do not commit credentials.');
  process.exit(1);
}
const pool = new Pool({ connectionString: required, ssl: process.env.PGSSLMODE === 'require' ? { rejectUnauthorized: true } : undefined });
const schema = fs.readFileSync(path.join(here, '001_initial_postgis.sql'), 'utf8');
const users = readJson('users.json');
const reports = readJson('reports.json');
const audits = readJson('review-audit.json');
const client = await pool.connect();
try {
  await client.query('BEGIN');
  await client.query(schema);
  for (const u of users) {
    await client.query(`INSERT INTO users(id,name,email,role,salt,password_hash,created_at)
      VALUES($1,$2,$3,$4,$5,$6,COALESCE($7::timestamptz,NOW())) ON CONFLICT(id) DO NOTHING`,
      [u.id,u.name,u.email,u.role,u.salt,u.hash,u.createdAt || null]);
  }
  for (const r of reports) {
    const lat = Number.isFinite(Number(r.latitude)) && r.latitude !== null ? Number(r.latitude) : null;
    const lon = Number.isFinite(Number(r.longitude)) && r.longitude !== null ? Number(r.longitude) : null;
    await client.query(`INSERT INTO reports(id,owner_id,category,description,location,latitude,longitude,geom,status,photo,source,created_at,reviewed_at,reviewed_by,reviewer_note)
      VALUES($1,$2,$3,$4,$5,$6,$7,CASE WHEN $6::double precision IS NULL OR $7::double precision IS NULL THEN NULL ELSE ST_SetSRID(ST_MakePoint($7,$6),4326)::geography END,$8,$9,$10,COALESCE($11::timestamptz,NOW()),$12,$13,$14)
      ON CONFLICT(id) DO NOTHING`,
      [r.id,r.ownerId || null,r.category || 'Other',r.description || '',r.location || '',lat,lon,r.status || 'Pending review',r.photo || null,r.source || 'Citizen submission — not yet verified',r.createdAt || null,r.reviewedAt || null,r.reviewedBy || null,r.reviewerNote || '']);
  }
  for (const a of audits) {
    await client.query(`INSERT INTO review_audit(id,report_id,reviewer_id,reviewer_email,from_status,to_status,note,created_at)
      VALUES($1,$2,$3,$4,$5,$6,$7,COALESCE($8::timestamptz,NOW())) ON CONFLICT(id) DO NOTHING`,
      [a.id,a.reportId,a.reviewerId || null,a.reviewerEmail || '',a.from || null,a.to || 'Pending review',a.note || '',a.createdAt || null]);
  }
  await client.query('COMMIT');
  console.log(`Migration complete: ${users.length} users, ${reports.length} reports, ${audits.length} audit entries processed.`);
  console.log('JSON files were not deleted or modified. Keep a secure backup before switching application storage.');
} catch (error) {
  await client.query('ROLLBACK');
  console.error('Migration failed; transaction rolled back:', error.message);
  process.exitCode = 1;
} finally {
  client.release();
  await pool.end();
}
