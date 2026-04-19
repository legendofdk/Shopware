import jwt from "jsonwebtoken";
import { config } from "./config.js";
import { getDb } from "./database.js";

export function signToken(user) {
  return jwt.sign(
    {
      sub: user.id,
      role: user.role,
      email: user.email,
    },
    config.jwtSecret,
    { expiresIn: "7d" },
  );
}

export async function requireAuth(request, response, next) {
  const header = request.headers.authorization ?? "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : "";

  if (!token) {
    response.status(401).json({ message: "Bạn cần đăng nhập." });
    return;
  }

  try {
    const payload = jwt.verify(token, config.jwtSecret);
    const db = await getDb();
    const user = db.users.find((item) => item.id === Number(payload.sub));

    if (!user) {
      response.status(401).json({ message: "Tài khoản không tồn tại." });
      return;
    }

    request.user = user;
    next();
  } catch {
    response.status(401).json({ message: "Token không hợp lệ hoặc đã hết hạn." });
  }
}

export function requireAdmin(request, response, next) {
  if (request.user?.role !== "admin") {
    response.status(403).json({ message: "Bạn không có quyền admin." });
    return;
  }

  next();
}
