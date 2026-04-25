# Full-Stack Dynamic Portfolio Plan

## Architecture Overview

### 1. Backend (Node.js + Express)
- **Location:** `server/` directory
- **Features:**
  - REST API for all content sections
  - JWT authentication for admin
  - Image upload middleware
  - CORS enabled for frontend

### 2. Database (Supabase / PostgreSQL)
Tables:
| Table | Purpose |
|-------|---------|
| `hero` | Profile name, subtitle, GPA, photo, typing phrases |
| `skills` | Tech icons, names, categories |
| `projects` | Title, desc, image, live_url, github_url, order |
| `timeline_items` | Project milestones, dates, descriptions |
| `timeline_impacts` | Impact snapshots per project |
| `hobbies` | Title, desc, image, order |
| `social_links` | Platform, URL, display order |
| `music` | Current track info, audio file URL |
| `site_settings` | Recruiter mode, theme colors, resume URL |
| `admins` | Admin credentials for panel access |

### 3. Frontend Updates
- Fetch all content from API on load
- Admin login modal
- Real-time updates when content changes

### 4. Admin Panel (`admin/`)
- **Dashboard:** Stats overview
- **Hero Editor:** Edit profile info, upload photo, manage typing phrases
- **Skills Manager:** Add/remove/reorder tech icons
- **Projects Manager:** Full CRUD for projects with image upload
- **Timeline Manager:** Manage milestones and impact data per project
- **Hobbies Manager:** CRUD for hobby cards
- **Social Links Manager:** Edit social URLs
- **Music Settings:** Update current track
- **Site Settings:** Toggle recruiter mode, update resume

### 5. Environment Files
- `.env` for Supabase credentials, JWT secret
- Clear setup instructions

---

## Step-by-Step Implementation

### Step 1: Create backend server structure
### Step 2: Set up Supabase schema
### Step 3: Create API routes
### Step 4: Update frontend to use API
### Step 5: Build admin panel
### Step 6: Add authentication
### Step 7: Test & verify

## File Structure After Completion
```
use forgn portfolio/
├── index.html              (updated - fetches from API)
├── style.css               (updated - admin styles added)
├── script.js               (updated - API integration)
├── admin/
│   ├── index.html          (admin login)
│   ├── dashboard.html      (admin dashboard)
│   ├── css/
│   │   └── admin.css
│   └── js/
│       └── admin.js
├── server/
│   ├── package.json
│   ├── .env.example
│   ├── server.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── hero.js
│   │   ├── skills.js
│   │   ├── projects.js
│   │   ├── timeline.js
│   │   ├── hobbies.js
│   │   ├── socials.js
│   │   ├── music.js
│   │   └── settings.js
│   ├── middleware/
│   │   ├── auth.js
│   │   └── upload.js
│   └── utils/
│       └── supabase.js
├── supabase/
│   └── schema.sql
└── README.md
```

---

**Approval needed to proceed with implementation.**

