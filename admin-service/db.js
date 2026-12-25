'use strict';

const oracledb = require('oracledb');

oracledb.outFormat = oracledb.OUT_FORMAT_OBJECT;
oracledb.fetchAsString = [oracledb.CLOB];

const DB_CONFIG = {
  user: process.env.ORACLE_USER || 'c##sketchify_admin',
  password: process.env.ORACLE_PASSWORD || 'sketchify',
  connectString: process.env.ORACLE_CONNECT_STRING || '127.0.0.1:1521/XE',
  poolMin: 1,
  poolMax: 6,
  poolIncrement: 1,
};

let poolPromise = null;

async function getPool() {
  if (!poolPromise) {
    poolPromise = oracledb.createPool(DB_CONFIG).catch((err) => {
      poolPromise = null;
      throw err;
    });
  }
  return poolPromise;
}

async function query(sql, binds = {}, options = {}) {
  const pool = await getPool();
  const conn = await pool.getConnection();
  try {
    return await conn.execute(sql, binds, {
      autoCommit: false,
      ...options,
    });
  } finally {
    await conn.close();
  }
}

async function ping() {
  try {
    const res = await query('SELECT 1 AS OK FROM DUAL');
    return Boolean(res.rows && res.rows[0] && res.rows[0].OK === 1);
  } catch (_) {
    return false;
  }
}

async function closePool() {
  if (!poolPromise) return;
  try {
    const pool = await poolPromise;
    await pool.close(2);
  } catch (_) {
    // Ignore close errors on shutdown
  } finally {
    poolPromise = null;
  }
}

module.exports = {
  getConnection: async () => (await getPool()).getConnection(),
  query,
  ping,
  closePool,
};
