const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateRegisterInput(body) {
  const name = String(body.name || "").trim();
  const email = String(body.email || "").trim().toLowerCase();
  const password = String(body.password || "");
  const errors = {};

  if (name.length < 2) {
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

  return {
    data: { name, email, password },
    errors,
    valid: Object.keys(errors).length === 0
  };
}

export function validateLoginInput(body) {
  const email = String(body.email || "").trim().toLowerCase();
  const password = String(body.password || "");
  const errors = {};

  if (!email) {
    errors.email = "E-posta adresi zorunludur.";
  } else if (!emailPattern.test(email)) {
    errors.email = "Geçerli bir e-posta adresi girin.";
  }

  if (!password) {
    errors.password = "Şifre zorunludur.";
  }

  return {
    data: { email, password },
    errors,
    valid: Object.keys(errors).length === 0
  };
}
