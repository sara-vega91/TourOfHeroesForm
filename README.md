# Tour of Heroes Form

A simple Angular application that implements a hero registration form with validation.

## Features

- **Template-driven form** with Angular Forms
- **Form validation** for required fields (Name and Hero Power)
- **Visual feedback** for validation states (green/red borders)
- **Submit and review** functionality
- **Edit capability** after submission
- **Create new hero** functionality

## Hero Model

The form collects the following hero information:
- **Name** (required): The hero's name
- **Alter Ego** (optional): The hero's civilian identity
- **Hero Power** (required): Select from predefined superpowers:
  - Super Strength
  - Super Speed
  - Flight
  - Telepathy
  - Invisibility

## Development Server

Run `npm start` for a dev server. Navigate to `http://localhost:4200/`. The application will automatically reload if you change any of the source files.

## Build

Run `npm run build` to build the project. The build artifacts will be stored in the `dist/` directory.

## Project Structure

```
src/
├── app/
│   ├── app.ts           # Main component with form logic
│   ├── app.html         # Form template
│   ├── app.css          # Component styles
│   ├── app.config.ts    # Application configuration
│   ├── hero.model.ts    # Hero interface definition
│   └── app.spec.ts      # Component tests
├── index.html           # Main HTML file
├── main.ts              # Application bootstrap
└── styles.css           # Global styles
```

## Technologies Used

- Angular 20.3.7
- TypeScript
- Template-driven Forms
- CSS for styling
