import { render, screen } from "@testing-library/react";
import Home from "../app/page";

describe("Home page", () => {
  it("renders the heading text", () => {
    render(<Home />);

    const heading = screen.getByRole("heading", { level: 1 });
    expect(heading).toBeInTheDocument();
    expect(heading).toHaveTextContent(
      "To get started, edit the page.tsx file."
    );
  });

  it("renders the Next.js logo image", () => {
    render(<Home />);

    const logo = screen.getByAltText("Next.js logo");
    expect(logo).toBeInTheDocument();
    expect(logo).toHaveAttribute("src");
  });

  it("renders the Vercel logomark image", () => {
    render(<Home />);

    const vercelLogo = screen.getByAltText("Vercel logomark");
    expect(vercelLogo).toBeInTheDocument();
  });

  it("renders the Deploy Now link", () => {
    render(<Home />);

    const deployLink = screen.getByRole("link", { name: /deploy now/i });
    expect(deployLink).toBeInTheDocument();
    expect(deployLink).toHaveAttribute("target", "_blank");
    expect(deployLink).toHaveAttribute("rel", "noopener noreferrer");
    expect(deployLink).toHaveAttribute(
      "href",
      expect.stringContaining("vercel.com/new")
    );
  });

  it("renders the Documentation link", () => {
    render(<Home />);

    const docsLink = screen.getByRole("link", { name: /documentation/i });
    expect(docsLink).toBeInTheDocument();
    expect(docsLink).toHaveAttribute("target", "_blank");
    expect(docsLink).toHaveAttribute("rel", "noopener noreferrer");
    expect(docsLink).toHaveAttribute(
      "href",
      expect.stringContaining("nextjs.org/docs")
    );
  });

  it("renders the Templates link", () => {
    render(<Home />);

    const templatesLink = screen.getByRole("link", { name: /templates/i });
    expect(templatesLink).toBeInTheDocument();
    expect(templatesLink).toHaveAttribute(
      "href",
      expect.stringContaining("vercel.com/templates")
    );
  });

  it("renders the Learning center link", () => {
    render(<Home />);

    const learningLink = screen.getByRole("link", { name: /learning/i });
    expect(learningLink).toBeInTheDocument();
    expect(learningLink).toHaveAttribute(
      "href",
      expect.stringContaining("nextjs.org/learn")
    );
  });

  it("renders the descriptive paragraph", () => {
    render(<Home />);

    expect(
      screen.getByText(/looking for a starting point or more instructions/i)
    ).toBeInTheDocument();
  });

  it("matches snapshot", () => {
    const { container } = render(<Home />);
    expect(container).toMatchSnapshot();
  });
});
