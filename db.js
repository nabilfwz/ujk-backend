const mysql=require("mysql2");


const db=mysql.createConnection({
    host:'localhost',
    user:'root',
    password:'root',
    port:'3306',
    database:'siswa_db'
});

db.connect((err)=>{
    if(err) throw err;
    console.log(`Koneksi database berhasil`);
    
})

module.exports=db;