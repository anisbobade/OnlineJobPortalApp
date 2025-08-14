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

exports.userregister = (name, username, email, password, role, status) => {
  return new Promise((resolve, reject) => {
    conn.query(
      "INSERT INTO users (name, username, email, password, role, status) VALUES (?, ?, ?, ?, ?, ?)",
      [name, username, email, password, role, status],
      (err, result) => {
        if (err) reject(err);
        else resolve(result);
      }
    );
  });
};


//user login



exports.findByEmailOrUsername = (emailOrUsername) => {
  return new Promise((resolve, reject) => {
    conn.query(
      "SELECT id, name, username, email, password, role, status FROM users WHERE email = ? OR username = ?",
      [emailOrUsername, emailOrUsername],
      (err, results) => {
        if (err) {
          reject(err);
        } else {
          // Return the first matched user or null
          resolve(results.length > 0 ? results[0] : null);
        }
      }
    );
  });
};

// Recuiter Register
exports.RRegister = (name, username, email, password) => {
  return new Promise((resolve, reject) => {
    conn.query(
      "INSERT INTO recuiter (name, username, email, password) VALUES (?, ?, ?, ?)",
      [name, username, email, password],
      (err, result) => {
        if (err) reject(err);
        else resolve(result);
      }
    );
  }
  )};

  // Recuiter Login
exports.RLogin = (email, password) => {
  return new Promise((resolve, reject) => {
    conn.query(
      "SELECT * FROM recuiter WHERE email = ? AND password = ?", 
      [email, password],
      (err, result) => {
        if (err) reject(err);
        else resolve(result);
      }
    );
  });
};
