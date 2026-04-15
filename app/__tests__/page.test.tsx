import { render, screen } from "@testing-library/react";
import Home from "../page";

// Mock next/image since it requires Next.js runtime
jest.mock("next/image", () => ({
  __esModule: true,
  default: (props: React.ImgHTMLAttributes<HTMLImageElement>) => {
    // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
    return <img {...props} />;
  },
}));

describe("Home page", () => {
  it("renders the Next.js logo", () => {
    render(<Home />);
    const logo = screen.getByAltText("Next.js logo");
    expect(logo).toBeInTheDocument();
  });

  it('renders the "Deploy now" link', () => {
    render(<Home />);
    const deployLink = screen.getByRole("link", { name: /deploy now/i });
    expect(deployLink).toBeInTheDocument();
    expect(deployLink).toHaveAttribute(
      "href",
      expect.stringContaining("vercel.com")
    );
  });

  it('renders the "Read our docs" link', () => {
    render(<Home />);
    const docsLink = screen.getByRole("link", { name: /read our docs/i });
    expect(docsLink).toBeInTheDocument();
    expect(docsLink).toHaveAttribute(
      "href",
      expect.stringContaining("nextjs.org/docs")
    );
  });

  it("renders the footer navigation links", () => {
    render(<Home />);
    expect(screen.getByRole("link", { name: /learn/i })).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /examples/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /go to nextjs\.org/i })
    ).toBeInTheDocument();
  });

  it("renders the getting started instructions", () => {
    render(<Home />);
    expect(screen.getByText(/get started by editing/i)).toBeInTheDocument();
    expect(screen.getByText("app/page.tsx")).toBeInTheDocument();
  });
});
