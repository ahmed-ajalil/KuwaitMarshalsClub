# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development Commands

### Building and Running
- `dotnet run` - Run the application locally (https://localhost:7010)
- `dotnet build` - Build the solution
- `dotnet restore` - Restore NuGet packages

### Solution Structure
This is a .NET Aspire solution with the main web application using Blazor Server (.NET 9.0):
- **KuwaitMarshalsClub** - Main Blazor Server web application
- **KuwaitMarshalsClub.AppHost** - .NET Aspire app orchestration
- **KuwaitMarshalsClub.ServiceDefaults** - Shared service configuration

## Architecture Overview

### Multi-Portal Structure
The application is architected to support multiple distinct portals:

1. **Main Website** - Public-facing site using default `MainLayout`
2. **Admin Portal** - Administrative interface at `/admin` route using `AdminLayout`
3. **Marshals Portal** - (Future) Marshal-specific interface

Each portal has its own:
- Layout components in `Components/{Portal}/Layout/`
- Pages in `Components/{Portal}/Pages/`
- Static assets (CSS/JS) in `wwwroot/`

### Component Organization
```
Components/
├── Admin/                 # Admin portal components
│   ├── Layout/
│   │   └── AdminLayout.razor
│   └── Pages/
│       └── Dashboard.razor
├── Layout/               # Main site layout
│   └── MainLayout.razor
└── Pages/               # Main site pages
    └── Home.razor
```

### Static Assets Structure
- `admin.css` / `admin.js` - Admin portal styling and functionality
- `app.css` - Main site styling
- Font Awesome icons used throughout admin portal

### Key Routing Patterns
- `/` - Main website home page
- `/admin` - Admin portal dashboard
- All admin routes should follow `/admin/{page}` pattern

### Layout Inheritance
- Admin pages use `@layout AdminLayout` directive
- Main site pages use default `MainLayout` via Routes.razor
- AdminLayout is completely self-contained with its own HTML structure

### Design System
The admin portal follows Kuwait Racing Track branding with:
- Professional motorsport theme with flag/racing iconography
- Responsive design with collapsible sidebar for mobile
- Color scheme based on CSS custom properties in admin.css
- Interactive elements with loading states and animations

## Important Implementation Notes
- Admin portal routes must use `AdminLayout` to maintain separate styling/navigation
- JavaScript functions in admin.js are globally scoped for admin portal interactions
- Each portal should remain organizationally separate for future scalability
- Static asset references use `~/` prefix for proper resolution