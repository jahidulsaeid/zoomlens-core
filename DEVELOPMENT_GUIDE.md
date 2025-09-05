# Development Guide for @zoomlens/core

## Local Development Setup

### 1. Development Workflow

```bash
# Install dependencies
pnpm install

# Start development mode (watches for changes)
pnpm run dev

# Type checking in watch mode
pnpm run type-check:watch

# Run tests in watch mode
pnpm run test:watch
```

### 2. Testing the Package Locally

#### Method 1: Using pnpm link (Recommended)

```bash
# In the package directory
pnpm run build
pnpm link --global

# In your test project
pnpm link --global @zoomlens/core

# When done testing, unlink
pnpm unlink --global @zoomlens/core
```

#### Method 2: Using relative path in test project

```bash
# In your test project's package.json
{
  "dependencies": {
    "@zoomlens/core": "file:../path/to/zoomlens-core"
  }
}
```

#### Method 3: Using tarball

```bash
# Create a tarball
pnpm pack

# Install the tarball in test project
pnpm add ./zoomlens-core-0.1.0.tgz
```

### 3. Creating a Test React App

```bash
# Create test app
npx create-react-app test-zoomlens --template typescript
cd test-zoomlens

# Link the package (after running pnpm link in zoomlens directory)
pnpm link --global @zoomlens/core

# Or install directly
# pnpm add file:../path/to/zoomlens-core
```

### 4. Example Test Component

Create `src/TestZoomLens.tsx` in your test app:

```tsx
import React from 'react';
import { ZoomLens } from '@zoomlens/core';

const TestZoomLens: React.FC = () => {
  return (
    <div style={{ padding: '20px' }}>
      <h1>ZoomLens Test</h1>
      
      {/* Basic Test */}
      <div style={{ marginBottom: '50px' }}>
        <h2>Basic Lens Zoom</h2>
        <ZoomLens
          src="https://via.placeholder.com/400x300"
          zoomSrc="https://via.placeholder.com/800x600"
          alt="Test image"
        />
      </div>

      {/* Custom Styling Test */}
      <div style={{ marginBottom: '50px' }}>
        <h2>Custom Styled Lens</h2>
        <ZoomLens
          src="https://via.placeholder.com/400x300"
          zoomSrc="https://via.placeholder.com/800x600"
          lensSize={150}
          zoomScale={3}
          zoomPosition="right"
          lensStyle={{
            border: '3px solid #ff0000',
            backgroundColor: 'rgba(255, 0, 0, 0.1)',
            borderRadius: '10px'
          }}
          zoomStyle={{
            border: '2px solid #00ff00',
            borderRadius: '8px'
          }}
          alt="Custom styled test"
        />
      </div>

      {/* Different Position Test */}
      <div style={{ marginBottom: '50px' }}>
        <h2>Zoom on Left</h2>
        <ZoomLens
          src="https://via.placeholder.com/400x300"
          zoomSrc="https://via.placeholder.com/800x600"
          zoomPosition="left"
          zoomWidth={350}
          alt="Left position test"
        />
      </div>
    </div>
  );
};

export default TestZoomLens;
```

Then use it in `src/App.tsx`:

```tsx
import React from 'react';
import TestZoomLens from './TestZoomLens';

function App() {
  return (
    <div className="App">
      <TestZoomLens />
    </div>
  );
}

export default App;
```

### 5. Development Commands

```bash
# Build the package
pnpm run build

# Clean build artifacts
pnpm run clean

# Run all tests
pnpm run test

# Run tests with coverage
pnpm run test:coverage

# Lint code
pnpm run lint

# Fix lint issues
pnpm run lint:fix

# Type check
pnpm run type-check

# Prepare for publishing (runs clean, build, test)
pnpm run prepublishOnly
```

### 6. Publishing Workflow

```bash
# Update version
npm version patch  # or minor, major

# Publish to npm (runs prepublishOnly automatically)
pnpm publish

# Publish with specific tag
pnpm publish --tag beta
```

### 7. File Structure for Testing

```
test-project/
├── package.json
├── src/
│   ├── App.tsx
│   ├── TestZoomLens.tsx
│   └── index.tsx
└── public/
    └── images/
        ├── product1.jpg
        ├── product1-large.jpg
        ├── product2.jpg
        └── product2-large.jpg
```

### 8. Common Development Issues

#### TypeScript Errors
- Ensure your test project has proper React types installed
- Make sure TypeScript versions are compatible

#### Module Resolution
- If using `pnpm link`, ensure the linked package is built
- Check that peer dependencies are installed in the test project

#### Hot Reload
- Use `pnpm run dev` in the package for automatic rebuilds
- Restart your test app when making significant changes

### 9. Testing Different Scenarios

Test the following scenarios in your development app:

1. **Basic functionality**: Hover, lens movement, zoom preview
2. **Different image sizes**: Small, large, portrait, landscape
3. **Different zoom positions**: left, right, top, bottom, original
4. **Custom styling**: CSS objects, class strings, Tailwind classes
5. **Error handling**: Broken image URLs, missing images
6. **Performance**: Large images, rapid mouse movements
7. **Responsive**: Different screen sizes, mobile simulation

### 10. Debugging Tips

```bash
# Enable verbose logging in development
NODE_ENV=development pnpm run build

# Check what files will be published
pnpm pack --dry-run

# Analyze bundle size
pnpm run build && ls -la dist/
```

This guide should help you develop and test the @zoomlens/core package effectively!
