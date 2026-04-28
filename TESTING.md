# Testing

This project uses [Jest](https://jestjs.io/) and [React Testing Library](https://testing-library.com/docs/react-testing-library/intro/) for unit testing.

## Testing Stack

| Tool | Purpose |
| --- | --- |
| **Jest** | Test runner, assertions, mocking |
| **React Testing Library** | Renders React components and queries the DOM |
| **jest-environment-jsdom** | Simulates a browser environment (DOM) in Node.js |
| **@testing-library/jest-dom** | Custom matchers like `toBeInTheDocument()` |

## Setup Overview

- **`jest.config.ts`** — Jest configuration using `next/jest` for automatic Next.js integration (handles SWC transforms, CSS/image mocking, and path alias resolution).
- **`jest.setup.ts`** — Imports `@testing-library/jest-dom` to make custom DOM matchers available in all test files.
- **`tsconfig.json`** `paths` — The `@/*` alias is mirrored in `jest.config.ts` via `moduleNameMapper` so imports like `@/lib/formatters` resolve correctly in tests.

## Running Tests

```bash
# Run all tests once
npm test

# Run tests in watch mode (re-runs on file changes)
npm run test:watch

# Run tests with coverage report
npm run test:coverage
```

## Test File Conventions

Tests can live in either of these locations:

- **`__tests__/` directories** — Co-located next to the source files they test (e.g., `lib/__tests__/formatters.test.ts`).
- **`.test.ts` / `.spec.ts` files** — Anywhere in the project (e.g., `lib/formatters.test.ts`).

## Example: Testing a Utility Function

The file `lib/formatters.ts` exports pure utility functions. Its tests in `lib/__tests__/formatters.test.ts` demonstrate:

- **Basic assertions** — Testing return values with `toBe()` and `toEqual()`.
- **Edge cases** — Empty strings, zero values, boundary conditions.
- **Error handling** — Verifying that invalid inputs throw with `toThrow()`.
- **Parameterized logic** — Multiple scenarios within a single `describe` block.

```ts
import { truncateText } from "../formatters";

describe("truncateText", () => {
  it("returns the original string when shorter than maxLength", () => {
    expect(truncateText("hello", 10)).toBe("hello");
  });

  it("truncates and appends ellipsis when longer than maxLength", () => {
    expect(truncateText("hello world", 5)).toBe("hello...");
  });
});
```

## Example: Testing a React Component

The file `app/__tests__/page.test.tsx` tests the Home page component and demonstrates:

- **Mocking Next.js modules** — `next/image` is mocked to render a plain `<img>` tag since the Next.js image optimization runtime isn't available in tests.
- **Querying the DOM** — Using `screen.getByRole()`, `screen.getByText()`, and `screen.getByAltText()` to find elements the way a user would.
- **Asserting presence** — `toBeInTheDocument()` from `@testing-library/jest-dom`.
- **Asserting attributes** — `toHaveAttribute("href", expect.stringContaining(...))` to verify links.

```tsx
import { render, screen } from "@testing-library/react";
import Home from "../page";

jest.mock("next/image", () => ({
  __esModule: true,
  default: (props: React.ImgHTMLAttributes<HTMLImageElement>) => {
    return <img {...props} />;
  },
}));

describe("Home page", () => {
  it("renders the Next.js logo", () => {
    render(<Home />);
    const logo = screen.getByAltText("Next.js logo");
    expect(logo).toBeInTheDocument();
  });
});
```

## Adding New Tests

1. Create a test file following the conventions above.
2. Import the module or component you want to test.
3. Use `describe` / `it` blocks to organize tests.
4. Run `npm test` to verify.

### Tips

- **Prefer user-centric queries** — Use `getByRole`, `getByText`, `getByLabelText` over `getByTestId`. This ensures your tests reflect how users interact with the UI.
- **Mock only what's necessary** — Only mock external dependencies (like `next/image`) that don't work outside the framework runtime. Keep tests as close to real behavior as possible.
- **Test behavior, not implementation** — Assert on what the user sees, not internal component state.
