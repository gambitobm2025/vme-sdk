class VMEClient {
  constructor({ baseUrl, projectSlug, token }) {
    this.baseUrl = baseUrl || "https://media.vizualpb.cloud";
    this.projectSlug = projectSlug || "general";
    this.token = token || null;
  }

  setToken(token) {
    this.token = token;
  }

  async login(email, password) {
    const res = await fetch(`${this.baseUrl}/api/core/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password })
    });

    const data = await res.json();
    if (!data.ok) throw new Error(data.error || "Login failed");

    this.token = data.token;
    return data;
  }

  async upload(file, folder = "uploads") {
    const form = new FormData();
    form.append("project_slug", this.projectSlug);
    form.append("folder", folder);
    form.append("file", file);

    const res = await fetch(`${this.baseUrl}/api/files/upload`, {
      method: "POST",
      headers: { Authorization: `Bearer ${this.token}` },
      body: form
    });

    return res.json();
  }

  async list(folder = "uploads") {
    const res = await fetch(
      `${this.baseUrl}/api/files?project_slug=${this.projectSlug}&folder=${folder}`,
      {
        headers: { Authorization: `Bearer ${this.token}` }
      }
    );

    return res.json();
  }

  async delete(folder, filename) {
    const res = await fetch(
      `${this.baseUrl}/api/files/${this.projectSlug}/${folder}/${filename}`,
      {
        method: "DELETE",
        headers: { Authorization: `Bearer ${this.token}` }
      }
    );

    return res.json();
  }

  async me() {
    const res = await fetch(`${this.baseUrl}/api/core/auth/me`, {
      headers: { Authorization: `Bearer ${this.token}` }
    });

    return res.json();
  }
}

export default VMEClient;
