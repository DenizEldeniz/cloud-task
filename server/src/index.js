import crypto from "node:crypto";
import bcrypt from "bcryptjs";
import cors from "cors";
import express from "express";
import rateLimit from "express-rate-limit";
import helmet from "helmet";
import { createToken, requireAuth } from "./auth.js";
import { categories, defaultCategoryIds, normalizeCategories } from "./categories.js";
import { config } from "./config.js";
import { getNews } from "./newsService.js";
import { publicUser, readUsers, writeUsers } from "./storage.js";
import { validateLoginInput, validateRegisterInput } from "./validation.js";

const app = express();

app.use(helmet());
app.use(
  cors({
    origin(origin, callback) {
      if (!origin || config.clientOrigins.includes(origin)) {
        callback(null, true);
        return;
      }

      callback(new Error("CORS origin not allowed."));
    },
    credentials: true
  })
);
app.use(express.json({ limit: "32kb" }));

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 20,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  message: { message: "Çok fazla deneme yapıldı. Lütfen daha sonra tekrar deneyin." }
});

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", provider: config.newsApiKey ? "newsapi" : "demo" });
});

app.get("/api/categories", (_req, res) => {
  res.json({ categories });
});

app.post("/api/auth/register", authLimiter, async (req, res) => {
  const validation = validateRegisterInput(req.body);

  if (!validation.valid) {
    return res.status(400).json({
      message: "Lütfen formdaki alanları kontrol edin.",
      errors: validation.errors
    });
  }

  const { name, email, password } = validation.data;

  const users = await readUsers();
  const exists = users.some((user) => user.email === email);

  if (exists) {
    return res.status(409).json({ message: "Bu e-posta zaten kayıtlı." });
  }

  const passwordHash = await bcrypt.hash(password, 12);
  const user = {
    id: crypto.randomUUID(),
    name,
    email,
    passwordHash,
    preferences: defaultCategoryIds,
    createdAt: new Date().toISOString()
  };

  users.push(user);
  await writeUsers(users);

  return res.status(201).json({
    token: createToken(user),
    user: publicUser(user)
  });
});

app.post("/api/auth/login", authLimiter, async (req, res) => {
  const validation = validateLoginInput(req.body);

  if (!validation.valid) {
    return res.status(400).json({
      message: "Lütfen formdaki alanları kontrol edin.",
      errors: validation.errors
    });
  }

  const { email, password } = validation.data;
  const users = await readUsers();
  const user = users.find((candidate) => candidate.email === email);

  if (!user) {
    return res.status(401).json({ message: "E-posta veya şifre hatalı." });
  }

  const validPassword = await bcrypt.compare(password, user.passwordHash);

  if (!validPassword) {
    return res.status(401).json({ message: "E-posta veya şifre hatalı." });
  }

  return res.json({
    token: createToken(user),
    user: publicUser(user)
  });
});

app.get("/api/me", requireAuth, (req, res) => {
  res.json({ user: req.publicUser });
});

app.put("/api/preferences", requireAuth, async (req, res) => {
  const preferences = normalizeCategories(req.body.categories);
  const users = await readUsers();
  const index = users.findIndex((user) => user.id === req.user.id);

  users[index] = {
    ...users[index],
    preferences,
    updatedAt: new Date().toISOString()
  };

  await writeUsers(users);

  res.json({ user: publicUser(users[index]) });
});

app.get("/api/news", requireAuth, async (req, res) => {
  const selectedCategories = req.query.categories
    ? normalizeCategories(req.query.categories)
    : req.user.preferences;

  const news = await getNews({
    categories: selectedCategories,
    query: req.query.q,
    pageSize: req.query.pageSize
  });

  res.json(news);
});

app.use((_req, res) => {
  res.status(404).json({ message: "Endpoint bulunamadı." });
});

app.use((error, _req, res, _next) => {
  res.status(500).json({ message: "Beklenmeyen bir hata oluştu." });
});

app.listen(config.port);
