const {Pool} = require('pg')

const pool = new Pool({
    user : 'postgres',
    host : 'localhost',
    database : 'candidateDB',
    password : '#post',
    port : 5432
})

module.exports = pool