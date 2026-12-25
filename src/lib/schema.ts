import "server-only";
import type { Pool, PoolConnection, RowDataPacket } from "mysql2/promise";
import bcrypt from "bcryptjs";
import { seedGallery, seedNews, seedProjects, seedTeam } from "./site-defaults";

// Every statement here is safe to run again: tables use CREATE TABLE IF NOT
// EXISTS, starter content is inserted only once (tracked in schema_meta), and
// nothing is ever dropped, truncated or deleted. Works on MySQL 8 and MariaDB.

const TABLE_OPTIONS = "ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci";

const TABLES = [
  `CREATE TABLE IF NOT EXISTS schema_meta (
    meta_key VARCHAR(64) NOT NULL PRIMARY KEY,
    meta_value VARCHAR(255) NOT NULL,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
  ) ${TABLE_OPTIONS}`,

  `CREATE TABLE IF NOT EXISTS admins (
    id INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(190) NOT NULL,
    name VARCHAR(120) NOT NULL DEFAULT '',
    password_hash VARCHAR(255) NOT NULL,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    last_login_at DATETIME NULL,
    UNIQUE KEY uq_admins_email (email)
  ) ${TABLE_OPTIONS}`,

  `CREATE TABLE IF NOT EXISTS admin_sessions (
    id INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
    token_hash CHAR(64) NOT NULL,
    admin_id INT UNSIGNED NOT NULL,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    expires_at DATETIME NOT NULL,
    UNIQUE KEY uq_sessions_token (token_hash),
    KEY idx_sessions_admin (admin_id),
    CONSTRAINT fk_sessions_admin FOREIGN KEY (admin_id) REFERENCES admins (id) ON DELETE CASCADE
  ) ${TABLE_OPTIONS}`,

  `CREATE TABLE IF NOT EXISTS rate_events (
    id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
    bucket VARCHAR(40) NOT NULL,
    ip_hash CHAR(64) NOT NULL,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    KEY idx_rate (bucket, ip_hash, created_at)
  ) ${TABLE_OPTIONS}`,

  `CREATE TABLE IF NOT EXISTS volunteers (
    id INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(120) NOT NULL,
    email VARCHAR(190) NOT NULL,
    phone VARCHAR(40) NOT NULL DEFAULT '',
    city VARCHAR(100) NOT NULL DEFAULT '',
    interest VARCHAR(120) NOT NULL DEFAULT '',
    availability VARCHAR(60) NOT NULL DEFAULT '',
    message TEXT NULL,
    status VARCHAR(16) NOT NULL DEFAULT 'new',
    admin_notes TEXT NULL,
    ip_hash CHAR(64) NOT NULL DEFAULT '',
    legacy_id VARCHAR(64) NULL,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    UNIQUE KEY uq_volunteers_legacy (legacy_id),
    KEY idx_volunteers_status (status, created_at)
  ) ${TABLE_OPTIONS}`,

  `CREATE TABLE IF NOT EXISTS contact_messages (
    id INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(120) NOT NULL,
    email VARCHAR(190) NOT NULL,
    phone VARCHAR(40) NOT NULL DEFAULT '',
    subject VARCHAR(160) NOT NULL DEFAULT '',
    message TEXT NOT NULL,
    status VARCHAR(16) NOT NULL DEFAULT 'new',
    admin_notes TEXT NULL,
    ip_hash CHAR(64) NOT NULL DEFAULT '',
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    KEY idx_messages_status (status, created_at)
  ) ${TABLE_OPTIONS}`,

  `CREATE TABLE IF NOT EXISTS site_content (
    content_key VARCHAR(64) NOT NULL PRIMARY KEY,
    value_json MEDIUMTEXT NOT NULL,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
  ) ${TABLE_OPTIONS}`,

  `CREATE TABLE IF NOT EXISTS projects (
    id INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
    slug VARCHAR(160) NOT NULL,
    title VARCHAR(200) NOT NULL,
    program_area VARCHAR(120) NOT NULL DEFAULT '',
    location VARCHAR(200) NOT NULL DEFAULT '',
    period VARCHAR(100) NOT NULL DEFAULT '',
    partners VARCHAR(300) NOT NULL DEFAULT '',
    summary TEXT NULL,
    body MEDIUMTEXT NULL,
    outcome TEXT NULL,
    image VARCHAR(500) NOT NULL DEFAULT '',
    gallery_json TEXT NULL,
    source VARCHAR(200) NOT NULL DEFAULT '',
    featured TINYINT(1) NOT NULL DEFAULT 0,
    published TINYINT(1) NOT NULL DEFAULT 1,
    sort_order INT NOT NULL DEFAULT 0,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    UNIQUE KEY uq_projects_slug (slug)
  ) ${TABLE_OPTIONS}`,

  `CREATE TABLE IF NOT EXISTS team_members (
    id INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(160) NOT NULL,
    designation VARCHAR(200) NOT NULL DEFAULT '',
    bio TEXT NULL,
    image VARCHAR(500) NOT NULL DEFAULT '',
    published TINYINT(1) NOT NULL DEFAULT 1,
    sort_order INT NOT NULL DEFAULT 0,
    legacy_id VARCHAR(64) NULL,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    UNIQUE KEY uq_team_legacy (legacy_id)
  ) ${TABLE_OPTIONS}`,

  `CREATE TABLE IF NOT EXISTS gallery_items (
    id INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
    image VARCHAR(500) NOT NULL,
    caption VARCHAR(300) NOT NULL DEFAULT '',
    published TINYINT(1) NOT NULL DEFAULT 1,
    sort_order INT NOT NULL DEFAULT 0,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
  ) ${TABLE_OPTIONS}`,

  `CREATE TABLE IF NOT EXISTS news_posts (
    id INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
    slug VARCHAR(160) NOT NULL,
    kind VARCHAR(20) NOT NULL DEFAULT 'news',
    title VARCHAR(200) NOT NULL,
    summary TEXT NULL,
    body MEDIUMTEXT NULL,
    image VARCHAR(500) NOT NULL DEFAULT '',
    file_url VARCHAR(500) NOT NULL DEFAULT '',
    location VARCHAR(200) NOT NULL DEFAULT '',
    published_at DATE NULL,
    published TINYINT(1) NOT NULL DEFAULT 1,
    legacy_id VARCHAR(64) NULL,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    UNIQUE KEY uq_news_slug (slug),
    UNIQUE KEY uq_news_legacy (legacy_id)
  ) ${TABLE_OPTIONS}`,

  `CREATE TABLE IF NOT EXISTS media (
    id INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
    filename VARCHAR(200) NOT NULL,
    mime VARCHAR(100) NOT NULL,
    size_bytes INT UNSIGNED NOT NULL,
    data MEDIUMBLOB NOT NULL,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
  ) ${TABLE_OPTIONS}`,
];

/** Runs a seed once. One transaction each, so a failure never leaves half the rows behind. */
async function seedOnce(conn: PoolConnection, key: string, run: () => Promise<void>) {
  const [rows] = await conn.query<RowDataPacket[]>("SELECT 1 FROM schema_meta WHERE meta_key = ?", [`seed:${key}`]);
  if (rows.length) return;
  await conn.beginTransaction();
  try {
    await run();
    await conn.query("INSERT IGNORE INTO schema_meta (meta_key, meta_value) VALUES (?, ?)", [`seed:${key}`, new Date().toISOString()]);
    await conn.commit();
  } catch (err) {
    await conn.rollback();
    throw err;
  }
}

async function seedContent(conn: PoolConnection) {
  await seedOnce(conn, "projects", async () => {
    let order = 0;
    for (const p of seedProjects) {
      await conn.query(
        `INSERT IGNORE INTO projects (slug, title, program_area, location, period, partners, summary, body, outcome, image, gallery_json, source, featured, published, sort_order)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [p.slug, p.title, p.program_area, p.location, p.period, p.partners, p.summary, p.body, p.outcome, p.image, JSON.stringify(p.gallery), p.source, p.featured ? 1 : 0, p.published ? 1 : 0, order++],
      );
    }
  });
  await seedOnce(conn, "team", async () => {
    let order = 0;
    for (const t of seedTeam) {
      await conn.query(
        "INSERT INTO team_members (name, designation, bio, image, published, sort_order) VALUES (?, ?, ?, ?, ?, ?)",
        [t.name, t.designation, t.bio, t.image, t.published ? 1 : 0, order++],
      );
    }
  });
  await seedOnce(conn, "gallery", async () => {
    let order = 0;
    for (const item of seedGallery) {
      await conn.query("INSERT INTO gallery_items (image, caption, sort_order) VALUES (?, ?, ?)", [item.image, item.caption, order++]);
    }
  });
  await seedOnce(conn, "news", async () => {
    for (const n of seedNews) {
      await conn.query(
        `INSERT IGNORE INTO news_posts (slug, kind, title, summary, body, image, file_url, location, published_at, published)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [n.slug, n.kind, n.title, n.summary, n.body, n.image, n.file_url, n.location, n.published_at, n.published ? 1 : 0],
      );
    }
  });
}

/**
 * Creates the first admin from ADMIN_EMAIL / ADMIN_PASSWORD when that email does
 * not exist yet. Existing admins are never changed, except with
 * ADMIN_RESET_PASSWORD=true, which sets that admin's password to ADMIN_PASSWORD.
 */
async function ensureFirstAdmin(conn: PoolConnection) {
  const email = (process.env.ADMIN_EMAIL || "").trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD || "";
  if (!email || !password) {
    const [rows] = await conn.query<RowDataPacket[]>("SELECT COUNT(*) AS n FROM admins");
    if (Number(rows[0].n) === 0) console.warn("[pdm] No admin exists yet. Set ADMIN_EMAIL and ADMIN_PASSWORD to create one.");
    return;
  }
  if (password.length < 10) {
    console.warn("[pdm] ADMIN_PASSWORD must be at least 10 characters. The admin account was not created or changed.");
    return;
  }
  const [existing] = await conn.query<RowDataPacket[]>("SELECT id FROM admins WHERE email = ?", [email]);
  if (!existing.length) {
    const hash = await bcrypt.hash(password, 12);
    await conn.query("INSERT INTO admins (email, name, password_hash) VALUES (?, ?, ?)", [email, process.env.ADMIN_NAME || "Administrator", hash]);
    console.log("[pdm] First admin account created.");
  } else if (process.env.ADMIN_RESET_PASSWORD === "true") {
    const hash = await bcrypt.hash(password, 12);
    await conn.query("UPDATE admins SET password_hash = ? WHERE id = ?", [hash, existing[0].id]);
    await conn.query("DELETE FROM admin_sessions WHERE admin_id = ?", [existing[0].id]);
    console.log("[pdm] Admin password reset from ADMIN_PASSWORD. Remove ADMIN_RESET_PASSWORD now.");
  }
}

export async function setupDatabase(pool: Pool) {
  const conn = await pool.getConnection();
  try {
    // Only one server process runs setup at a time.
    await conn.query("SELECT GET_LOCK('pdm_setup', 20)");
    for (const sql of TABLES) await conn.query(sql);
    await seedContent(conn);
    await ensureFirstAdmin(conn);
  } finally {
    await conn.query("SELECT RELEASE_LOCK('pdm_setup')").catch(() => {});
    conn.release();
  }
}
