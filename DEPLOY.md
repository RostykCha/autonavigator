# Deploy autonavigator.ai on Render + Porkbun DNS

## Prerequisites

- GitHub account with this repo pushed
- Render account (render.com)
- Porkbun account with `autonavigator.ai` domain

---

## Step 1: Push to GitHub

```bash
git add -A
git commit -m "chore: prepare for deployment"
git remote add origin https://github.com/YOUR_USERNAME/autonavigator.git
git push -u origin main
```

If remote already exists, just push:

```bash
git push origin main
```

---

## Step 2: Create Web Service on Render

1. Go to https://dashboard.render.com
2. Click **New +** > **Web Service**
3. Connect your GitHub account if not already connected
4. Select the `autonavigator` repository
5. Configure the service:

| Setting          | Value            |
|------------------|------------------|
| **Name**         | autonavigator    |
| **Region**       | Oregon (US West) |
| **Branch**       | main             |
| **Runtime**      | Node             |
| **Build Command**| `npm install && npm run build` |
| **Start Command**| `npm run start`  |
| **Instance Type**| Free or Starter ($7/mo recommended — free tier has cold starts) |

6. Click **Create Web Service**
7. Wait for the build to complete (2-5 minutes)
8. Verify it works at `https://autonavigator.onrender.com`

---

## Step 3: Add Custom Domain on Render

1. In Render, go to your `autonavigator` service
2. Click **Settings** > scroll to **Custom Domains**
3. Click **Add Custom Domain**
4. Add: `autonavigator.ai` — Render will show you the required DNS records
5. Add: `www.autonavigator.ai` — note the DNS records for this too

Render will provide either:
- An **A record** IP (e.g., `216.24.57.1`) for the root domain
- A **CNAME** target (e.g., `autonavigator.onrender.com`) for www

Write these down for the next step.

---

## Step 4: Configure DNS on Porkbun

1. Log in to https://porkbun.com
2. Go to **Domain Management** > click `autonavigator.ai`
3. Click **DNS** tab
4. Delete any existing A, AAAA, or CNAME records for the root domain and www

### Add Root Domain Record

| Field  | Value                              |
|--------|------------------------------------|
| Type   | **A**                              |
| Host   | *(leave blank — this is the root)* |
| Answer | The IP address Render gave you     |
| TTL    | 600                                |

### Add WWW Record

| Field  | Value                              |
|--------|------------------------------------|
| Type   | **CNAME**                          |
| Host   | `www`                              |
| Answer | `autonavigator.onrender.com`       |
| TTL    | 600                                |

### (Optional) Redirect www to root

If you want `www.autonavigator.ai` to redirect to `autonavigator.ai`:
- You can handle this in Next.js middleware, or
- Some registrars offer URL forwarding — Porkbun does under **Domain Forwarding**

---

## Step 5: Verify & Wait

1. Go back to Render > **Custom Domains** section
2. Render will show a checkmark once DNS is verified
3. SSL certificate is auto-provisioned (takes a few minutes after DNS propagates)
4. DNS propagation can take **5 minutes to 48 hours** (usually under 30 min)

### Test

```bash
# Check DNS propagation
nslookup autonavigator.ai

# Visit in browser
https://autonavigator.ai
```

---

## Step 6: Auto-Deploy (Already Configured)

Render auto-deploys on every push to `main` by default. To update the site:

```bash
git add -A
git commit -m "feat: update landing page"
git push origin main
```

Render will rebuild and redeploy automatically.

---

## Troubleshooting

| Problem | Fix |
|---------|-----|
| Site shows Render 404 | Build failed — check Render logs |
| Domain not resolving | DNS not propagated yet — wait or check records |
| SSL error / not secure | Wait 10-15 min after DNS verification for cert |
| Cold start (30s load) | Upgrade from Free to Starter tier ($7/mo) |
| Porkbun parking page shows | Delete Porkbun's default DNS records first |
