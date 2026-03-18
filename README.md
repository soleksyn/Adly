# Adly

A modern classifieds platform for posting and browsing ads by category, city, and price.

## Tech Stack

**Backend:**
- ASP.NET Core 10
- Entity Framework Core 9 (Code-First)
- SQL Server
- JWT Authentication

**Frontend:**
- React 19
- Vite
- Tailwind CSS v4

## Project Structure

```
Adly/
├── src/
│   ├── Adly.API/              # ASP.NET Core Web API
│   ├── Adly.Application/      # Services, DTOs, Interfaces
│   ├── Adly.Domain/           # Entities, Enums
│   └── Adly.Infrastructure/   # EF Core DbContext, Migrations, Repositories
├── client/                    # React + Vite frontend
└── Adly.sln
```
