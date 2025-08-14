let admin = require("../models/admin.js");

exports.loginAdmin = (req, res) => {
    let { email, password, secretkey } = req.body;

    admin.adminlogin(email, password, secretkey)
        .then((result) => {
            console.log("Admin login result:", result);

            if (result.length > 0) {
                req.session.admin = {
                    id: result[0].id,
                    email: result[0].email
                };
                res.json({ msg: "Verified" });
            } else {
                res.json({ msg: "Invalid Admin" });
            }
        })
        .catch((err) => {
            console.error("Admin login error:", err);
            res.status(500).json({ msg: "error during admin login" });
        });
};

//user Regiter

exports.UserRegister = async (req, res) => {
  let { name, username, email, password } = req.body;

  try {
    let result = await admin.userregister(
      name,
      username,
      email,
      password,
      'user',     // default role
      'active'    // default status
    );

    console.log("Insert Success:", result);
    res.json({ msg: "Registered Successfully" });
  } catch (err) {
    console.error(" Registration Error:", err);

    if (err.code === 'Duplicate Data Found!') { 
      return res.status(400).json({ msg: "Email or Username already exists" });
    }

    return res.status(500).json({ msg: "Error", error: err.message });
  }
};


// user login
exports.UserLogin = async (req, res) => {
  let { emailOrUsername, password } = req.body;

  try {
    let user = await admin.findByEmailOrUsername(emailOrUsername);

    if (!user) {
      return res.json({ msg: "User not found" });
    }

    // Check if account is active
    if (user.status !== 'active') {
      return res.json({ msg: `Account ${user.status}` });
    }

    if (user.password === password) {
      req.session.user = {
        id: user.id,
        name: user.name,
        email: user.email,
        username: user.username,
        role: user.role,      
        status: user.status
      };

      return res.json({ msg: "Verified" });
    } else {
      return res.json({ msg: "Invalid Password" });
    }
  } catch (err) {
    console.error("Login Error:", err);
    return res.status(500).json({ msg: "Server error" });
  }
};

// Recuiter Register
exports.RecuiterRegister = async (req, res) => {
  let { name, username, email, password } = req.body;

  try {
    let result = await admin.RRegister(
      name,
      username,
      email,
      password
    );

    console.log("Recuiter Insert Success:", result);
    res.json({ msg: "Registered Successfully" });
  } catch (err) {
    console.error("Recuiter Registration Error:", err);
    res.status(500).json({ msg: "Error", error: err.message });
  }
};

// Recuiter login
exports.RecuiterLogin = async (req, res) => {
  let { email, password } = req.body;

  try {
    let recs = await admin.RLogin(email, password);

    if (!recs || recs.length === 0) {
      return res.json({ msg: "Invalid email or password" });
    }

    let rec = recs[0];

    req.session.rec = {
      id: rec.id,
      name: rec.name,
      email: rec.email,
      username: rec.username,
    };

    return res.json({ msg: "Verified" });
  } catch (err) {
    console.error("Login error:", err);
    res.status(500).json({ msg: "Server error" });
  }
};
