const sql = require('mssql');

// Configuration for MSSQL
const config1 = {
  user: 'mbp_login',
    password: 'N@g14My}.eM=',
    server: 'sqlsvr-gff-uat-centralus.database.windows.net', // e.g., localhost or 192.168.1.10
    database: 'sqldb-apollo-staging-uat',
    options: {
      encrypt: true, // set to true if using Azure
      trustServerCertificate: true // use this for local dev
  },
  pool: {
    max: 10,
    min: 0,
    idleTimeoutMillis: 30000,
  }
};

const config2 = {
   user: 'mbp_login',
    password: 'N@g14My}.eM=',
    server: 'sqlsvr-gff-uat-centralus.database.windows.net', // e.g., localhost or 192.168.1.10
    database: 'sqldb-mbp-uat',
    options: {
      encrypt: true, // set to true if using Azure
      trustServerCertificate: true // use this for local dev
    },
  pool: {
    max: 10,
    min: 0,
    idleTimeoutMillis: 30000,
  }
};

// Connection pools
const pool1 = new sql.ConnectionPool(config1).connect()
  .then(pool => {
    console.log('Connected to DB1');
    return pool;
  })
  .catch(err => {
    console.error('Connection to DB1 failed', err);
    throw err;
  });

const pool2 = new sql.ConnectionPool(config2).connect()
  .then(pool => {
    console.log('Connected to DB2');
    return pool;
  })
  .catch(err => {
    console.error('Connection to DB2 failed', err);
    throw err;
  });

// Generic query executor
async function queryFromPool(poolPromise, sqlQuery) {
  const pool = await poolPromise;
  const request = pool.request();
  const result = await request.query(sqlQuery);
  return result.recordset;
}

// Close both pools
async function closePools() {
  const p1 = await pool1;
  const p2 = await pool2;
  await p1.close();
  await p2.close();
}

module.exports = {
  sql,
  queryDb1: (sqlQuery) => queryFromPool(pool1, sqlQuery),
  queryDb2: (sqlQuery) => queryFromPool(pool2, sqlQuery),
  closePools,
};