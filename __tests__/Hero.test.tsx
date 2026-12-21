import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import Hero from "@/components/Hero";
import { PageInfo } from "@/typings";

const pageInfo = { name: "Elwin Chiong" } as PageInfo;

describe("Hero", () => {
    it("shows the name and main links", () => {
        render(<Hero pageInfo={pageInfo} projects={[]} />);
        expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(/Elwin\s*Chiong/);
        expect(screen.getByRole("link", { name: /View Work/ })).toHaveAttribute("href", "#work");
        expect(screen.getByRole("link", { name: "GitHub" })).toHaveAttribute(
            "href",
            "https://github.com/Elwinc2799"
        );
        expect(screen.getByRole("link", { name: "LinkedIn" })).toHaveAttribute(
            "href",
            "https://linkedin.com/in/elwin-chiong-3602b5222/"
        );
    });

    it("has no resume link, because the PDF is not in the repo", () => {
        render(<Hero pageInfo={pageInfo} projects={[]} />);
        expect(screen.queryByRole("link", { name: /Resume/ })).not.toBeInTheDocument();
    });

    it("has no AI question box", () => {
        render(<Hero pageInfo={pageInfo} projects={[]} />);
        expect(screen.queryByPlaceholderText(/Ask me anything/)).not.toBeInTheDocument();
        expect(screen.queryByRole("textbox")).not.toBeInTheDocument();
    });
});
