<h1 align="center">
  <img src="https://img.shields.io/badge/Adly-Classifieds%20Platform-00C896?style=for-the-badge" alt="Adly">
</h1>

<p align="center">
  A clean, modern local classifieds board built with <strong>ASP.NET Core 10</strong> + <strong>React 19</strong>.
  <br/>Post and browse both commercial and non-commercial ads by category, city, and price.
</p>

---

## Tech Stack

| Layer | Technology |
|---|---|
| **Backend** | ASP.NET Core 10, EF Core 9 (Code-First) |
| **Database** | SQL Server (LocalDB or full instance) |
| **Frontend** | React 19, Vite, Tailwind CSS v4 |
| **Auth** | JWT (PBKDF2 password hashing) |

---

## Project Structure

```
Adly/
├── src/
│   ├── Adly.API/           ← ASP.NET Core Web API
│   ├── Adly.Application/   ← Services, DTOs, Interfaces
│   ├── Adly.Domain/        ← Entities, Enums
│   └── Adly.Infrastructure/← EF Core DbContext, Migrations, Repositories
├── client/                 ← React + Vite frontend
├── seed_data.sql           ← Optional seed script (5 users, 25 ads)
└── Adly.sln
```

---

## Prerequisites

Make sure the following are installed on your machine:

- [.NET 10 SDK](https://dotnet.microsoft.com/download)
- [Node.js 20+](https://nodejs.org/) and npm
- **SQL Server** — one of:
  - [SQL Server Express LocalDB](https://learn.microsoft.com/en-us/sql/database-engine/configure-windows/sql-server-express-localdb) *(Windows, zero config)*
  - [SQL Server Developer Edition](https://www.microsoft.com/en-us/sql-server/sql-server-downloads) *(full local instance)*
  - [SQL Server via Docker](https://hub.docker.com/_/microsoft-mssql-server) *(cross-platform)*
- [EF Core CLI tools](https://learn.microsoft.com/en-us/ef/core/cli/dotnet):
  ```bash
  dotnet tool install --global dotnet-ef
  ```

---

## Local Setup

### 1 — Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/adly.git
cd adly
```

### 2 — Configure the backend

Open `src/Adly.API/appsettings.json` and update the connection string to match your local SQL Server:

```jsonc
{
  "ConnectionStrings": {
    // Option A — LocalDB (Windows only, no installation needed):
    "DefaultConnection": "Server=(localdb)\\mssqllocaldb;Database=Adly_DB;Trusted_Connection=True;TrustServerCertificate=True"

    // Option B — Full local SQL Server instance:
    // "DefaultConnection": "Server=localhost;Database=Adly_DB;Trusted_Connection=True;TrustServerCertificate=True"

    // Option C — SQL Server with username/password:
    // "DefaultConnection": "Server=localhost;Database=Adly_DB;User Id=sa;Password=YourPassword;TrustServerCertificate=True"
  },
  "Jwt": {
    "Key": "CHANGE_THIS_TO_A_RANDOM_32_CHAR_STRING_IN_PROD",
    "Issuer": "Adly",
    "Audience": "AdlyClient"
  }
}
```

> **Security note:** For local development the defaults are fine.  
> For any shared/production environment, replace `Jwt:Key` with a strong random secret and never commit it to git.

### 3 — Create the database

The database is created automatically via EF Core migrations. Run from the repo root:

```bash
cd src/Adly.API
dotnet ef database update
```

This will:
1. Create the `Adly_DB` database on your SQL Server instance (if it doesn't exist).
2. Apply all migrations — creating tables (`Users`, `Ads`, `Categories`, `SavedAds`).
3. Seed the default **categories** defined in the migrations (Electronics, Vehicles, Real Estate, Services, Other + all subcategories).

> You do **not** need to write any SQL manually — EF Core handles everything.

### 4 — (Optional) Seed sample data

A ready-made script with **5 users and 25 ads** is included:

```bash
# Using sqlcmd (comes with SQL Server tools):
sqlcmd -S localhost -d Adly_DB -i seed_data.sql

# Or open seed_data.sql in SQL Server Management Studio (SSMS)
# and execute it against the Adly_DB database.
```

**Important:** The seed script inserts users with placeholder `PasswordHash` values.  
To be able to log in, register each user through the API after seeding the ads,  
or generate correct PBKDF2 hashes with this snippet (run in any C# REPL / LINQPad):

```csharp
using System.Security.Cryptography;

string HashPassword(string password)
{
    var salt = RandomNumberGenerator.GetBytes(16);
    var hash = Rfc2898DeriveBytes.Pbkdf2(password, salt, 100_000, HashAlgorithmName.SHA256, 32);
    return Convert.ToBase64String(salt) + ":" + Convert.ToBase64String(hash);
}

Console.WriteLine(HashPassword("Password123")); // paste result into seed_data.sql
```

Then run a quick `UPDATE` to fix the hashes:

```sql
UPDATE Users SET PasswordHash = '<generated_hash>' WHERE Email = 'alice@example.com';
-- repeat for each user
```

### 5 — Start the backend

```bash
cd src/Adly.API
dotnet run
```

The API will be available at:
- `https://localhost:7001` (HTTPS)
- `http://localhost:5000` (HTTP)

Swagger UI: `https://localhost:7001/swagger`

### 6 — Configure and start the frontend

```bash
cd client

# Copy the environment file
cp .env.example .env
# (on Windows):  copy .env.example .env

# Install dependencies
npm install

# Start the dev server
npm run dev
```

The app will open at **`http://localhost:5173`**.

The `.env` file points the frontend to the API:

```env
VITE_API_BASE_URL=https://localhost:7001/api
```

If your API runs on a different port, update this value accordingly.

---

## Publishing to GitHub

### First time

```bash
# From the repo root
git init
git add .
git commit -m "initial commit"

# Create a repo on github.com, then:
git remote add origin https://github.com/YOUR_USERNAME/adly.git
git branch -M main
git push -u origin main
```

### What gets committed / what doesn't

| Committed ✅ | Ignored 🚫 |
|---|---|
| Source code, migrations | `node_modules/`, `bin/`, `obj/` |
| `appsettings.json` (with safe defaults) | `appsettings.Development.json` |
| `seed_data.sql` | `.env`, `.env.local` |
| `.env.example` (template) | `.idea/`, `.vs/` |

> **Tip:** if you accidentally committed `node_modules` or `bin/` before adding `.gitignore`,  
> run `git rm -r --cached node_modules client/node_modules` then commit again.

---

## How the database is created on a new machine

When someone clones the project and runs `dotnet ef database update`:

1. EF Core reads the connection string from `appsettings.json`.
2. It connects to the SQL Server instance on that machine.
3. It creates the database (`Adly_DB`) if it doesn't exist.
4. It runs all pending migrations in order.
5. Categories are seeded automatically via `HasData()` in the migrations.

**No manual SQL is required.** The only thing a new contributor needs is a running SQL Server instance and the correct connection string.

---

## Common Issues

| Problem | Fix |
|---|---|
| `dotnet ef` not found | Run `dotnet tool install --global dotnet-ef` |
| Cannot connect to SQL Server | Check that SQL Server service is running; verify the connection string |
| HTTPS certificate error in browser | Run `dotnet dev-certs https --trust` |
| `VITE_API_BASE_URL` not working | Make sure `.env` exists in `client/` (copy from `.env.example`) |
| CORS error in browser | Check that `appsettings.json` allows `http://localhost:5173` |
| Login fails after seeding | Regenerate `PasswordHash` values as described in step 4 |

---

## License

MIT
