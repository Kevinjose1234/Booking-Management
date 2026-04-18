const db = require("../config/db");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

exports.register = async (req, res) => {
  const { name, email, password } = req.body;

  const hashed = await bcrypt.hash(password, 10);

  db.query(
    "INSERT INTO users (name, email, password) VALUES (?, ?, ?)",
    [name, email, hashed],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json("User Registered");
    }
  );
};

exports.login = (req, res) => {
  const { email, password } = req.body;

  db.query(
    "SELECT * FROM users WHERE email = ?",
    [email],
    async (err, result) => {
      if (err) return res.status(500).json(err);

      if (result.length === 0)
        return res.status(400).json("User not found");

      const user = result[0];

      const valid = await bcrypt.compare(password, user.password);

      if (!valid)
        return res.status(400).json("Wrong password");

      const token = jwt.sign({ id: user.id }, "secretkey", {
        expiresIn: "1h",
      });

      res.json({ token });
    }
  );
};