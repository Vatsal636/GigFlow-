# GigFlow – API Documentation

## 🛰️ Base URL
`http://localhost:5000/api`

## 🔑 Authentication
| Endpoint | Method | Description | Auth Required |
| :--- | :--- | :--- | :--- |
| `/auth/register` | `POST` | Create a new account | No |
| `/auth/login` | `POST` | Login and receive JWT | No |
| `/auth/me` | `GET` | Get current user profile | Yes |

## 📊 Dashboard
| Endpoint | Method | Description | RBAC |
| :--- | :--- | :--- | :--- |
| `/dashboard/summary` | `GET` | Analytics & chart data | Role-aware |

## 🎯 Leads Management
| Endpoint | Method | Description | RBAC |
| :--- | :--- | :--- | :--- |
| `/leads` | `GET` | List leads (search/filter/page) | Owned (Sales) / All (Admin) |
| `/leads` | `POST` | Create a new lead | Yes |
| `/leads/:id` | `GET` | Get lead details + Scoring | Owned (Sales) / All (Admin) |
| `/leads/:id` | `PATCH` | Update lead details | Owned (Sales) / All (Admin) |
| `/leads/:id` | `DELETE` | Delete a lead | Admin Only |
| `/leads/export/csv` | `GET` | Export to CSV | Role-aware |

## 📝 CRM Features
| Endpoint | Method | Description |
| :--- | :--- | :--- |
| `/leads/:id/notes` | `GET` | Fetch all notes for a lead |
| `/leads/:id/notes` | `POST` | Add a new note |
| `/leads/:id/notes/:noteId` | `DELETE` | Delete a note (Author/Admin) |
| `/leads/:id/activity` | `GET` | Fetch audit trail (Timeline) |

## 📐 Response Example (Lead with Scoring)
```json
{
  "success": true,
  "data": {
    "_id": "645a...",
    "name": "Rahul Sharma",
    "status": "Qualified",
    "leadScore": 85,
    "leadTemperature": "Hot",
    "scoreBreakdown": {
      "source": 30,
      "status": 40,
      "priority": 15,
      "followUp": 0,
      "recency": 0
    }
  }
}
```

## 🛠️ Query Parameters (GET /leads)
- `search`: Search by name or email
- `status`: New, Contacted, Qualified, Lost
- `source`: Website, Instagram, Referral
- `sort`: `latest` (default), `oldest`
- `page`: Page number for pagination

## 🛡️ RBAC Enforcement
- **Admin**: Complete read/write access to all resources. Only role allowed to `DELETE` leads.
- **Sales**: Restricted to leads they created. All analytics and lists are automatically filtered by `createdBy`.
