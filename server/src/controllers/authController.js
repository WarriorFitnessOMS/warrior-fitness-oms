// Login and change password for the admin
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import prisma from "../db.js";

// POST /api/auth/login
export async function login(req, res) {
  const { username, password } = req.body;
  const admin = await prisma.admin.findUnique({ where: { username } });

  // Check the username and password
  if (!admin || !(await bcrypt.compare(password, admin.password))) {
    return res.status(401).json({ message: "Wrong username or password" });
  }

  // Make a token that lasts 8 hours (one work shift)
  const token = jwt.sign({ id: admin.id }, process.env.JWT_SECRET, { expiresIn: "8h" });
  res.json({ token, username: admin.username });
}

// PUT /api/auth/password
export async function changePassword(req, res) {
  const { oldPassword, newPassword } = req.body;
  const admin = await prisma.admin.findUnique({ where: { id: req.admin.id } });

  if (!(await bcrypt.compare(oldPassword, admin.password))) {
    return res.status(400).json({ message: "Old password is wrong" });
  }
  if (!newPassword || newPassword.length < 6) {
    return res.status(400).json({ message: "New password needs at least 6 characters" });
  }

  const hash = await bcrypt.hash(newPassword, 10);
  await prisma.admin.update({ where: { id: admin.id }, data: { password: hash } });
  res.json({ message: "Password changed" });
}
