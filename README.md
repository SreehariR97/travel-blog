# Travel Blog

A modern, responsive travel blog built with Next.js 14, TypeScript, Tailwind CSS, and Prisma.

## Features

- 📝 **Create Travel Stories**: Write about your adventures with Markdown support
- 🖼️ **Photo Galleries**: Add multiple photos to each travel post
- 🌍 **Country Organization**: Filter posts by country
- 📅 **Date Tracking**: Keep track of when you visited each place
- 📱 **Responsive Design**: Looks great on phones, tablets, and desktops
- ✏️ **Edit/Delete Posts**: Full CRUD functionality for your posts
- 🔍 **Filtering & Sorting**: Organize posts by date or country

## Tech Stack

- **Frontend**: Next.js 14 (App Router), React, TypeScript
- **Styling**: Tailwind CSS
- **Database**: SQLite with Prisma ORM
- **Icons**: Lucide React
- **Markdown**: React Markdown
- **Date Handling**: date-fns

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd travelblog
```

2. Install dependencies:
```bash
npm install
```

3. Set up the database:
```bash
npx prisma migrate dev
```

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

## Usage

### Creating a New Post

1. Click on "New Post" in the navigation
2. Fill in the trip details:
   - Title of your trip
   - Country you visited
   - Date of visit
   - Your story (supports Markdown formatting)
   - Image URLs (paste URLs of your photos)
3. Click "Create Post" to publish

### Viewing Posts

- **Home Page**: Shows your 6 most recent trips
- **All Trips**: Browse all your travel posts with filtering options
- **Individual Posts**: Click on any post to read the full story

### Editing Posts

1. Navigate to any post
2. Click the "Edit" button
3. Update any details
4. Save changes or delete the post

### Adding Images

- Posts support multiple images
- Enter image URLs one at a time
- The first image becomes the featured image
- Additional images appear in a gallery at the bottom of the post

## Markdown Support

Your stories support Markdown formatting:
- `**bold text**` for **bold**
- `*italic text*` for *italic*
- `# Heading` for headings
- Lists, quotes, and more!

## Database

The app uses SQLite for simplicity. The database file is located at `prisma/dev.db`.

To view or modify the database directly:
```bash
npx prisma studio
```

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import the project on Vercel
3. Set up environment variables if needed
4. Deploy!

Note: For production, consider using PostgreSQL instead of SQLite.

## Environment Variables

Create a `.env` file in the root directory:
```
DATABASE_URL="file:./dev.db"
```

## Contributing

Feel free to submit issues and enhancement requests!

## License

MIT