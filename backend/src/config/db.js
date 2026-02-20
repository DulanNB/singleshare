const mysql = require('mysql2');

const pool = mysql.createPool({
    host: process.env.DB_HOST || 'localhost',
    port: process.env.DB_PORT || 3306,
    database: process.env.DB_NAME || 'ecom',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
});

const promisePool = pool.promise();

promisePool
    .query('SELECT 1')
    .then(() => console.log('✅ MySQL connected successfully'))
    .catch((err) => console.error('❌ MySQL connection failed:', err.message));

module.exports = promisePool;
