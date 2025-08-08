let conn=require("../../db.js");

exports.adminlogin=((...save)=>{
    return new Promise((resolve,reject)=>{
        conn.query("select * from admin where email=? and password=?  and secretkey=?",[...save],(err,result)=>{
            if(err)
            {
                reject(err);
            }else{
                resolve(result);
            }
        })
    })
})

//User Register


exports.userregister = (name, username, email, password) => {
  return new Promise((resolve, reject) => {
    const sql = "INSERT INTO users (name, username, email, password) VALUES (?, ?, ?, ?)";
    const values = [name, username, email, password];

    conn.query(sql, values, (err, result) => {
      if (err) {
        reject(err); 
      } else {
        resolve(result); 
      }
    });
  });
};

//user login

exports.findByEmailOrUsername = (emailOrUsername) => {
  return new Promise((resolve, reject) => {
    const sql = "SELECT * FROM users WHERE email = ? OR username = ?";
    conn.query(sql, [emailOrUsername, emailOrUsername], (err, rows) => {
      if (err) {
        reject(err);
      } else {
        resolve(rows[0]); // only return the first match
      }
    });
  });
};
