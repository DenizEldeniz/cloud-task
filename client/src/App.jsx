import { useCallback, useEffect, useMemo, useState } from "react";
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Clock3,
  Info,
  LogOut,
  Newspaper,
  RefreshCw,
  Search,
  UserRound
} from "lucide-react";
import { api } from "./api";

const tokenKey = "denizhaber_token";
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const fallbackCategories = [
  { id: "technology", label: "Teknoloji" },
  { id: "sports", label: "Spor" },
  { id: "business", label: "Ekonomi" },
  { id: "health", label: "Sağlık" },
  { id: "science", label: "Bilim" },
  { id: "entertainment", label: "Eğlence" }
];

function formatDate(value) {
  return new Intl.DateTimeFormat("tr-TR", {
    day: "numeric",
    month: "long",
    year: "numeric"
  }).format(new Date(value));
}

function formatTime(value) {
  return new Intl.DateTimeFormat("tr-TR", {
    hour: "2-digit",
    minute: "2-digit"
  }).format(new Date(value));
}

function BrandLogo() {
  return (
    <div className="brand-logo" aria-label="Deniz Haber">
      <span>Deniz</span>
      <strong>Haber</strong>
    </div>
  );
}

function BreakingBar({ headline = "Gündemin sıcak başlıkları ve son dakika gelişmeleri" }) {
  return (
    <div className="breaking-bar">
      <strong>Son Dakika</strong>
      <span>{formatTime(new Date())}</span>
      <p>{headline}</p>
    </div>
  );
}

function AlertMessage({ children, type = "info" }) {
  const Icon = type === "error" ? AlertCircle : type === "success" ? CheckCircle2 : Info;

  return (
    <div className={`alert-message ${type}`} role={type === "error" ? "alert" : "status"}>
      <Icon size={18} />
      <span>{children}</span>
    </div>
  );
}

function PublicNewsHeader({ mode, onModeChange }) {
  return (
    <header className="public-header">
      <BreakingBar headline="Günün öne çıkan başlıkları Deniz Haber'de" />
      <div className="masthead">
        <div className="date-line">
          <span>{formatDate(new Date())}</span>
          <span>Güncel {formatTime(new Date())}</span>
        </div>
        <BrandLogo />
        <div className="auth-header-actions">
          <button
            className={mode === "login" ? "outline-action active" : "outline-action"}
            onClick={() => onModeChange("login")}
            type="button"
          >
            Giriş Yap
          </button>
          <button
            className={mode === "register" ? "solid-action active" : "solid-action"}
            onClick={() => onModeChange("register")}
            type="button"
          >
            Kaydol
          </button>
        </div>
      </div>
      <nav className="public-nav" aria-label="Ana haber kategorileri">
        <span>Manşet</span>
        <span>Son Dakika</span>
        <span>Ekonomi</span>
        <span>Spor</span>
        <span>Teknoloji</span>
        <span>Sağlık</span>
        <span>Bilim</span>
      </nav>
    </header>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <BrandLogo />
        <nav aria-label="Alt menü">
          <a href="#top">Anasayfa</a>
          <a href="#top">Ekonomi</a>
          <a href="#top">Spor</a>
          <a href="#top">Teknoloji</a>
          <a href="#top">Sağlık</a>
        </nav>
        <p>© {new Date().getFullYear()} Deniz Haber. Tüm hakları saklıdır.</p>
      </div>
    </footer>
  );
}

function AuthPanel({ onAuth }) {
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const isRegister = mode === "register";

  function updateField(field, value) {
    setForm((current) => ({ ...current, [field]: value }));
    setError("");
    setFieldErrors((current) => {
      const next = { ...current };
      delete next[field];
      return next;
    });
  }

  function switchMode(nextMode) {
    setMode(nextMode);
    setError("");
    setFieldErrors({});
  }

  function validateForm() {
    const errors = {};
    const email = form.email.trim();
    const password = form.password;

    if (isRegister && form.name.trim().length < 2) {
      errors.name = "Ad soyad en az 2 karakter olmalıdır.";
    }

    if (!email) {
      errors.email = "E-posta adresi zorunludur.";
    } else if (!emailPattern.test(email)) {
      errors.email = "Geçerli bir e-posta adresi girin.";
    }

    if (!password) {
      errors.password = "Şifre zorunludur.";
    } else if (password.length < 8) {
      errors.password = "Şifre en az 8 karakter olmalıdır.";
    }

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");

    if (!validateForm()) {
      return;
    }

    setLoading(true);

    try {
      const payload = isRegister
        ? await api.register({
            name: form.name.trim(),
            email: form.email.trim(),
            password: form.password
          })
        : await api.login({ email: form.email.trim(), password: form.password });

      onAuth(payload);
    } catch (err) {
      setError(err.message);
      if (err.errors) {
        setFieldErrors(err.errors);
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="auth-page" id="top">
      <PublicNewsHeader mode={mode} onModeChange={switchMode} />

      <section className="auth-news-layout">
        <article className="auth-lead">
          <span className="section-label">Manşet</span>
          <h1>Günün öne çıkan gelişmeleri okurlarla buluşuyor.</h1>
          <p>
            Ekonomiden spora, teknolojiden sağlığa kadar güncel başlıklar ve son dakika
            gelişmeleri Deniz Haber&apos;de.
          </p>
        </article>

        <section className="auth-paper-card" aria-label="Oturum formu">
          <div className="form-heading">
            <span>{isRegister ? "Yeni Okur Kaydı" : "Okur Girişi"}</span>
            <h2>{isRegister ? "Hesabını oluştur" : "Haber akışına gir"}</h2>
          </div>

          <div className="segmented">
            <button
              className={mode === "login" ? "active" : ""}
              type="button"
              onClick={() => switchMode("login")}
            >
              Giriş Yap
            </button>
            <button
              className={mode === "register" ? "active" : ""}
              type="button"
              onClick={() => switchMode("register")}
            >
              Kaydol
            </button>
          </div>

          <form onSubmit={handleSubmit} className="auth-form" noValidate>
            {isRegister ? (
              <label>
                Ad Soyad
                <input
                  aria-invalid={Boolean(fieldErrors.name)}
                  autoComplete="name"
                  className={fieldErrors.name ? "invalid" : ""}
                  value={form.name}
                  onChange={(event) => updateField("name", event.target.value)}
                />
                {fieldErrors.name ? <span className="field-error">{fieldErrors.name}</span> : null}
              </label>
            ) : null}

            <label>
              E-posta
              <input
                aria-invalid={Boolean(fieldErrors.email)}
                autoComplete="email"
                className={fieldErrors.email ? "invalid" : ""}
                type="email"
                value={form.email}
                onChange={(event) => updateField("email", event.target.value)}
              />
              {fieldErrors.email ? <span className="field-error">{fieldErrors.email}</span> : null}
            </label>

            <label>
              Şifre
              <input
                aria-invalid={Boolean(fieldErrors.password)}
                autoComplete={isRegister ? "new-password" : "current-password"}
                className={fieldErrors.password ? "invalid" : ""}
                minLength={8}
                type="password"
                value={form.password}
                onChange={(event) => updateField("password", event.target.value)}
              />
              {fieldErrors.password ? (
                <span className="field-error">{fieldErrors.password}</span>
              ) : null}
            </label>

            {error ? <AlertMessage type="error">{error}</AlertMessage> : null}

            <button className="primary-button" disabled={loading} type="submit">
              {loading ? "İşleniyor..." : isRegister ? "Kaydı Tamamla" : "Giriş Yap"}
            </button>
          </form>
        </section>
      </section>
      <Footer />
    </main>
  );
}

function CategoryNav({ categories, activeSection, onSelect }) {
  return (
    <nav className="category-nav" aria-label="Haber kategorileri">
      <button
        className={activeSection === "home" ? "active" : ""}
        onClick={() => onSelect("home")}
        type="button"
      >
        Anasayfa
      </button>
      {categories.map((category) => (
        <button
          className={activeSection === category.id ? "active" : ""}
          key={category.id}
          onClick={() => onSelect(category.id)}
          type="button"
        >
          {category.label}
        </button>
      ))}
    </nav>
  );
}

function Header({
  activeSection,
  categories,
  onLogout,
  onQueryChange,
  onSectionSelect,
  query,
  user
}) {
  return (
    <header className="site-header">
      <BreakingBar />
      <div className="masthead">
        <div className="date-line">
          <span>{formatDate(new Date())}</span>
          <span>Güncel {formatTime(new Date())}</span>
        </div>
        <BrandLogo />
        <div className="account-tools">
          <label className="site-search">
            <Search size={18} />
            <input
              aria-label="Haber ara"
              onChange={(event) => onQueryChange(event.target.value)}
              placeholder="Ara"
              value={query}
            />
          </label>
          <div className="reader-chip">
            <UserRound size={17} />
            <span>{user.name}</span>
            <button aria-label="Çıkış yap" onClick={onLogout} title="Çıkış yap" type="button">
              <LogOut size={16} />
            </button>
          </div>
        </div>
      </div>
      <CategoryNav
        activeSection={activeSection}
        categories={categories}
        onSelect={onSectionSelect}
      />
    </header>
  );
}

function CategoryPanel({ categories, selected, onToggle, onSave, saving }) {
  const selectedSet = useMemo(() => new Set(selected), [selected]);

  return (
    <section className="interest-box" aria-label="İlgi alanları">
      <div className="interest-header">
        <h2>İlgi Alanlarım</h2>
        <button disabled={saving} onClick={onSave} type="button">
          {saving ? "Kaydediliyor" : "Düzenle"}
        </button>
      </div>
      <div className="interest-options">
        {categories.map((category) => {
          const checked = selectedSet.has(category.id);

          return (
            <label className={checked ? "interest-option checked" : "interest-option"} key={category.id}>
              <input checked={checked} onChange={() => onToggle(category.id)} type="checkbox" />
              <span>{category.label}</span>
              {checked ? <Check size={14} /> : null}
            </label>
          );
        })}
      </div>
      <p>Haber akışını ilgi alanlarına göre kişiselleştiriyorsun.</p>
    </section>
  );
}

function ArticleImage({ article }) {
  return <img alt="" src={article.imageUrl || "/news-placeholder.svg"} />;
}

function LeadStory({ article, categoryLabel }) {
  if (!article) {
    return <div className="empty-state">Haberler yükleniyor...</div>;
  }

  return (
    <article className="lead-story">
      <ArticleImage article={article} />
      <div className="lead-overlay">
        <span>Manşet</span>
        <h1>{article.title}</h1>
        <p>{article.description}</p>
        <div>
          <strong>{categoryLabel}</strong>
          <time dateTime={article.publishedAt}>{formatTime(article.publishedAt)}</time>
        </div>
      </div>
    </article>
  );
}

function SecondaryStory({ article, categoryLabel }) {
  return (
    <article className="secondary-story">
      <ArticleImage article={article} />
      <div>
        <span>{categoryLabel}</span>
        <h2>{article.title}</h2>
        <time dateTime={article.publishedAt}>{formatTime(article.publishedAt)}</time>
      </div>
    </article>
  );
}

function NewsCard({ article, categoryLabel }) {
  return (
    <article className="news-card">
      <ArticleImage article={article} />
      <div className="news-card-body">
        <span>{categoryLabel}</span>
        <h3>{article.title}</h3>
        <p>{article.description}</p>
        <div className="card-footer">
          <time dateTime={article.publishedAt}>{formatDate(article.publishedAt)}</time>
          <a href={article.url} rel="noreferrer" target="_blank">
            Haberi oku
          </a>
        </div>
      </div>
    </article>
  );
}

function BreakingList({ articles }) {
  const items = articles.slice(0, 5);

  return (
    <aside className="breaking-list" aria-label="Son dakika haberleri">
      <div className="side-title">
        <h2>Son Dakika</h2>
        <Clock3 size={18} />
      </div>
      {items.map((article) => (
        <a href={article.url} key={article.id} rel="noreferrer" target="_blank">
          <time dateTime={article.publishedAt}>{formatTime(article.publishedAt)}</time>
          <span>{article.title}</span>
        </a>
      ))}
    </aside>
  );
}

function SkeletonLine({ className = "" }) {
  return <span className={`skeleton-line ${className}`} />;
}

function NewsSkeleton() {
  return (
    <div className="news-results skeleton-results" aria-busy="true" aria-label="Haberler yükleniyor">
      <section className="front-grid skeleton-front" aria-hidden="true">
        <article className="skeleton-lead">
          <span className="skeleton-badge" />
          <SkeletonLine className="wide" />
          <SkeletonLine className="title" />
          <SkeletonLine className="short" />
        </article>

        <div className="secondary-column">
          {[1, 2].map((item) => (
            <article className="skeleton-secondary" key={item}>
              <span className="skeleton-media" />
              <div>
                <SkeletonLine className="tiny" />
                <SkeletonLine className="medium" />
                <SkeletonLine className="short" />
              </div>
            </article>
          ))}
        </div>

        <aside className="skeleton-breaking">
          <div className="skeleton-side-title">
            <SkeletonLine className="heading" />
            <span className="skeleton-dot" />
          </div>
          {[1, 2, 3, 4, 5].map((item) => (
            <div className="skeleton-news-row" key={item}>
              <SkeletonLine className="time" />
              <SkeletonLine className="row-title" />
            </div>
          ))}
        </aside>
      </section>

      <section className="below-fold skeleton-below" aria-hidden="true">
        <aside className="skeleton-interest">
          <SkeletonLine className="heading" />
          <div className="skeleton-tags">
            {[1, 2, 3, 4, 5, 6].map((item) => (
              <span className="skeleton-tag" key={item} />
            ))}
          </div>
          <SkeletonLine className="medium" />
          <SkeletonLine className="short" />
        </aside>

        <section className="skeleton-feed">
          <div className="skeleton-side-title">
            <SkeletonLine className="heading" />
            <span className="skeleton-dot" />
          </div>
          <div className="news-card-grid">
            {[1, 2, 3].map((item) => (
              <article className="skeleton-card" key={item}>
                <span className="skeleton-media" />
                <div>
                  <SkeletonLine className="tiny" />
                  <SkeletonLine className="medium" />
                  <SkeletonLine className="wide" />
                  <SkeletonLine className="short" />
                </div>
              </article>
            ))}
          </div>
        </section>
      </section>
    </div>
  );
}

function Dashboard({ token, user, onUserChange, onLogout }) {
  const [categories, setCategories] = useState(fallbackCategories);
  const [selected, setSelected] = useState(user.preferences || []);
  const [activeSection, setActiveSection] = useState("home");
  const [query, setQuery] = useState("");
  const [articles, setArticles] = useState([]);
  const [provider, setProvider] = useState("");
  const [message, setMessage] = useState("");
  const [statusMessage, setStatusMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const categoryLabels = useMemo(
    () => new Map(categories.map((category) => [category.id, category.label])),
    [categories]
  );

  const feedCategories = useMemo(() => {
    if (activeSection === "home") {
      return categories.map((category) => category.id);
    }

    return [activeSection];
  }, [activeSection, categories]);

  const activeTitle =
    activeSection === "home" ? "Anasayfa" : categoryLabels.get(activeSection) || "Haberler";

  const activeSummary =
    activeSection === "home"
      ? "Tüm kategoriler"
      : `${activeTitle} haberleri`;

  const loadNews = useCallback(async () => {
    setLoading(true);
    setError("");
    setStatusMessage("");

    try {
      const payload = await api.news(token, { categories: feedCategories, query, pageSize: 18 });
      setArticles(payload.articles || []);
      setProvider(payload.provider);
      setMessage(payload.message || "");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [feedCategories, query, token]);

  useEffect(() => {
    api.categories().then((payload) => setCategories(payload.categories)).catch(() => {});
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(loadNews, 250);
    return () => window.clearTimeout(timer);
  }, [loadNews]);

  function toggleCategory(categoryId) {
    setStatusMessage("");
    setSelected((current) => {
      if (current.includes(categoryId)) {
        return current.length === 1 ? current : current.filter((item) => item !== categoryId);
      }

      return [...current, categoryId];
    });
  }

  async function savePreferences() {
    setSaving(true);
    setError("");
    setStatusMessage("");

    try {
      const payload = await api.updatePreferences(token, selected);
      onUserChange(payload.user);
      setStatusMessage("Tercihleriniz kaydedildi.");
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  const leadArticle = articles[0];
  const secondaryArticles = articles.slice(1, 3);
  const gridArticles = articles.slice(3);
  const featuredArticles = gridArticles.length ? gridArticles : articles.slice(0, 3);
  const hasArticles = articles.length > 0;

  return (
    <div className="news-site" id="top">
      <Header
        activeSection={activeSection}
        categories={categories}
        onLogout={onLogout}
        onQueryChange={setQuery}
        onSectionSelect={setActiveSection}
        query={query}
        user={user}
      />

      <main className="news-container">
        <div className="page-title-row">
          <div>
            <span className="section-label">Size Özel</span>
            <h1>{activeTitle}</h1>
            <p>
              {activeSummary}
              {provider ? ` | ${provider === "newsapi" ? "Canlı haber akışı" : "Editör seçkisi"}` : ""}
            </p>
          </div>
          <button className="refresh-button" disabled={loading} onClick={loadNews} type="button">
            <RefreshCw size={17} />
            {loading ? "Güncelleniyor" : "Yenile"}
          </button>
        </div>

        {message ? <AlertMessage>{message}</AlertMessage> : null}
        {statusMessage ? <AlertMessage type="success">{statusMessage}</AlertMessage> : null}
        {error ? <AlertMessage type="error">{error}</AlertMessage> : null}
        {loading && hasArticles ? (
          <div className="loading-strip" role="status">
            Haberler güncelleniyor...
          </div>
        ) : null}

        {loading && !hasArticles ? (
          <NewsSkeleton />
        ) : hasArticles ? (
          <div className={loading ? "news-results refreshing" : "news-results"} aria-busy={loading}>
            <section className="front-grid" aria-label="Manset haberleri">
              <LeadStory
                article={leadArticle}
                categoryLabel={categoryLabels.get(leadArticle.category) || leadArticle.category}
              />
              <div className="secondary-column">
                {secondaryArticles.map((article) => (
                  <SecondaryStory
                    article={article}
                    categoryLabel={categoryLabels.get(article.category) || article.category}
                    key={article.id}
                  />
                ))}
              </div>
              <BreakingList articles={articles} />
            </section>

            <section className="below-fold">
              <CategoryPanel
                categories={categories}
                onSave={savePreferences}
                onToggle={toggleCategory}
                saving={saving}
                selected={selected}
              />
              <section className="personal-feed" aria-label="Sizin için öne çıkanlar">
                <div className="side-title feed-title">
                  <h2>Sizin İçin Öne Çıkanlar</h2>
                  <Newspaper size={18} />
                </div>
                <div className="news-card-grid">
                  {featuredArticles.map((article) => (
                    <NewsCard
                      article={article}
                      categoryLabel={categoryLabels.get(article.category) || article.category}
                      key={article.id}
                    />
                  ))}
                </div>
              </section>
            </section>
          </div>
        ) : (
          <div className="empty-state stable-state">Bu filtrelerle haber bulunamadı.</div>
        )}
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  const [token, setToken] = useState(() => localStorage.getItem(tokenKey));
  const [user, setUser] = useState(null);
  const [booting, setBooting] = useState(Boolean(token));

  useEffect(() => {
    if (!token) {
      setBooting(false);
      return;
    }

    api
      .me(token)
      .then((payload) => setUser(payload.user))
      .catch(() => {
        localStorage.removeItem(tokenKey);
        setToken(null);
      })
      .finally(() => setBooting(false));
  }, [token]);

  function handleAuth(payload) {
    localStorage.setItem(tokenKey, payload.token);
    setToken(payload.token);
    setUser(payload.user);
  }

  function handleLogout() {
    localStorage.removeItem(tokenKey);
    setToken(null);
    setUser(null);
  }

  if (booting) {
    return <div className="boot-screen">Deniz Haber hazırlanıyor...</div>;
  }

  if (!token || !user) {
    return <AuthPanel onAuth={handleAuth} />;
  }

  return (
    <Dashboard
      onLogout={handleLogout}
      onUserChange={setUser}
      token={token}
      user={user}
    />
  );
}
