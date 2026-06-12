import jwt from "jsonwebtoken";
import { config } from "./config.js";
import { readUsers, publicUser } from "./storage.js";

export function createToken(user) {
  return jwt.sign({ sub: user.id, email: user.email }, config.jwtSecret, {
    expiresIn: "7d"
  });
}

export async function requireAuth(req, res, next) {
  try {
    const header = req.headers.authorization || "";
    const [scheme, token] = header.split(" ");

    if (scheme !== "Bearer" || !token) {
      return res.status(401).json({ message: "Oturum gerekli." });
    }

    const payload = jwt.verify(token, config.jwtSecret);
    const users = await readUsers();
    const user = users.find((candidate) => candidate.id === payload.sub);

    if (!user) {
      return res.status(401).json({ message: "Kullanıcı bulunamadı." });
    }

    req.user = user;
    req.publicUser = publicUser(user);
    return next();
  } catch {
    return res.status(401).json({ message: "Geçersiz veya süresi dolmuş oturum." });
  }
}
