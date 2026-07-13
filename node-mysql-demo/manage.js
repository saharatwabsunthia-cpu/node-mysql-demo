const express = require('express');
const bodyParser = require('body-parser');
const mysql = require('mysql');
const PORT = 5000;
const app = express();
app.set('view engine','ejs');
app.use(bodyParser.urlencoded({ entended: false}));
app.use(bodyParser.json());
const connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'cusdb',
    charset: 'utf8mb4'
});

connection.connect((err) => {
    if (err){
        console.error('เชื่อมต่อไม่ได้จ้า:', err);
        process.exit(1);
    }
    console.log('เชื่อต่อ MySQL ได้แล้วจ้า');
});
app.get('/project', (req,res) => {
    const sql = 'SELECT cusid, cusname, tel, job FROM custb';
    connection.query(sql, (err, results) =>{
        const message = req.query.message || null;
        const error = req.query.error || (err ? err.message : null);
        return res.render('customer',{
            customers: results || [],
            message,
            error
        });
    });
});
app.get('/',(req, res) => {
    return res.redirect('/project');
});
app.listen(PORT, () => {
    console.log('เซิร์ฟทำงานที่ http://localhost:${PORT}');
    });