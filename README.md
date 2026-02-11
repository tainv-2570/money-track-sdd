# Money Track

A modern web application for personal expense tracking and financial management. Money Track provides an intuitive interface to manage transactions, organize expenses by categories, analyze spending patterns, and export financial data.

## Features

- 📊 **Dashboard**: View spending overview and insights by category
- 💳 **Transaction Management**: Create, update, and delete expense transactions
- 🏷️ **Category Management**: Organize expenses into custom categories
- 📈 **Date Range Filtering**: Filter and analyze spending data by time period
- 📥 **CSV Export**: Export transaction data for external analysis

## Technology Stack

- **Frontend**: Next.js 14+, React, TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth
- **Testing**: Jest, React Testing Library

## Requirements

- Node.js 18+ or Bun
- npm, yarn, pnpm, or bun package manager
- Supabase account

## Installation

### 1. Clone Repository

```bash
git clone <repository-url>
cd money-track-sdd
```

### 2. Install Dependencies

```bash
npm install
# or
yarn install
# or
pnpm install
# or
bun install
```

### 3. Configure Environment Variables

Create a `.env.local` file based on `.env.example`:

```bash
cp .env.example .env.local
```

Update the Supabase environment variables:

```
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
```

### 4. Initialize Database (Optional)

To initialize the database schema:

```bash
supabase db push
```

## Running the Application

### Development Server

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.

### Production Build

```bash
npm run build
npm start
```

### Running Tests

```bash
npm test
```

### Linting and Code Formatting

```bash
npm run lint
npm run format
```

## Project Structure

```
money-track-sdd/
├── src/
│   ├── app/                 # Next.js app directory
│   │   ├── api/            # API routes
│   │   ├── auth/           # Authentication pages
│   │   ├── categories/     # Categories management page
│   │   ├── dashboard/      # Dashboard page
│   │   └── transactions/   # Transaction pages
│   ├── components/          # Reusable React components
│   ├── lib/                # Utility libraries
│   ├── services/           # API service clients
│   ├── types/              # TypeScript type definitions
│   └── utils/              # Helper functions
├── supabase/               # Supabase configuration
├── public/                 # Static assets
├── specs/                  # Specification documents
└── package.json
```

## API Endpoints

- `GET /api/dashboard` - Retrieve dashboard data with spending overview
- `GET /api/transactions` - Retrieve list of transactions
- `POST /api/transactions` - Create a new transaction
- `PUT /api/transactions/:id` - Update an existing transaction
- `DELETE /api/transactions/:id` - Delete a transaction
- `GET /api/categories` - Retrieve list of categories

## Getting Started with Development

1. **Install dependencies**: `npm install`
2. **Configure environment**: Create `.env.local` with Supabase credentials
3. **Start development server**: `npm run dev`
4. **Open in browser**: Navigate to `http://localhost:3000`

## Contributing

We welcome contributions! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## Best Practices

- Write clear commit messages
- Follow the existing code style
- Add tests for new features
- Update documentation as needed
- Use TypeScript for type safety

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For issues, questions, or suggestions, please open an issue on the repository.
