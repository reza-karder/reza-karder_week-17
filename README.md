# Contact Management App
A modern contact management application built with React 19 and Vite.

## Tech Stack

- **React 19.2.7** - UI framework
- **Vite 8** - Build tool and dev server
- **React Hook Form** - Form management with Yup validation
- **json-server** - Mock REST API
- **React Toastify** - Toast notifications
- **CSS Modules** - Scoped styling

## Getting Started

### Installation

```bash
# Install dependencies
npm install
```

### Running the App

```bash
# Start the development server
npm run dev

# In a separate terminal, start the JSON server
npx json-server db.json --port 3000
```

## Project Structure

```
src/
├── components/
│   ├── common/          # Reusable UI components (Button, Input, Avatar, etc.)
│   ├── contacts/        # Contact-related components (ContactCard, ContactProfile, etc.)
│   ├── layout/          # Layout components (Header)
│   └── modals/          # Modal components (ContactForm, Settings, DeleteConfirm)
├── context/             # React Context providers (Contacts, Settings, Filters)
├── constants/           # App constants (themes, sort options, form config)
├── services/            # API service functions
├── validators/          # Yup validation schemas
├── utils/               # Utility functions
├── styles/              # Global styles and fonts
└── assets/              # Static assets (Inter font files)
```

## API Endpoints

The app uses `json-server` with the following endpoints:

- `GET /contacts` - Get all contacts
- `POST /contacts` - Create a contact
- `PATCH /contacts/:id` - Update a contact
- `DELETE /contacts/:id` - Delete a contact