import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, vi, beforeEach } from "vitest";
import FilterBar from "@/components/FilterBar";
import type { TMDBGenre } from "@/types/tmdb";

const mockGenres: TMDBGenre[] = [
  { id: 28, name: "Action" },
  { id: 35, name: "Comedy" },
  { id: 18, name: "Drama" },
];

const mockPush = vi.fn();

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: mockPush }),
  usePathname: () => "/",
  useSearchParams: () => ({
    get: (_key: string) => null,
    toString: () => "",
  }),
}));

describe("FilterBar", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("renders search input and all dropdowns", () => {
    render(<FilterBar genres={mockGenres} />);

    expect(screen.getByPlaceholderText("Search movies...")).toBeInTheDocument();
    expect(
      screen.getByRole("combobox", { name: /filter by genre/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("combobox", { name: /filter by year/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("combobox", { name: /sort movies/i }),
    ).toBeInTheDocument();
  });

  it("renders all genre options", () => {
    render(<FilterBar genres={mockGenres} />);

    expect(screen.getByText("Action")).toBeInTheDocument();
    expect(screen.getByText("Comedy")).toBeInTheDocument();
    expect(screen.getByText("Drama")).toBeInTheDocument();
  });

  it("updates search input value as user types", async () => {
    const user = userEvent.setup();
    render(<FilterBar genres={mockGenres} />);

    const input = screen.getByPlaceholderText("Search movies...");
    await user.type(input, "Inception");

    expect(input).toHaveValue("Inception");
  });

  it("updates genre dropdown value when genre is selected", async () => {
    const user = userEvent.setup();
    render(<FilterBar genres={mockGenres} />);

    const genreSelect = screen.getByRole("combobox", {
      name: /filter by genre/i,
    });
    await user.selectOptions(genreSelect, "28");

    expect(genreSelect).toHaveValue("28");
  });

  it("shows filter tag and clear button when search has a value", async () => {
    const user = userEvent.setup();
    render(<FilterBar genres={mockGenres} />);

    const input = screen.getByPlaceholderText("Search movies...");
    await user.type(input, "Inception");

    // Filter tag and clear all should be visible immediately on input change
    await waitFor(() => {
      expect(screen.getByText('"Inception"')).toBeInTheDocument();
      expect(screen.getByText("Clear all")).toBeInTheDocument();
    });
  });

  it("shows filter tag for selected genre", async () => {
    const user = userEvent.setup();
    render(<FilterBar genres={mockGenres} />);

    await user.selectOptions(
      screen.getByRole("combobox", { name: /filter by genre/i }),
      "28",
    );

    await waitFor(() => {
      // Query the remove button by aria-label — unique to the filter tag
      expect(
        screen.getByRole("button", { name: /remove action filter/i }),
      ).toBeInTheDocument();
      expect(screen.getByText("Clear all")).toBeInTheDocument();
    });
  });

  it("clears search input when clear button is clicked", async () => {
    const user = userEvent.setup();
    render(<FilterBar genres={mockGenres} />);

    const input = screen.getByPlaceholderText("Search movies...");
    await user.type(input, "Inception");

    await waitFor(() => screen.getByText("Clear all"));
    await user.click(screen.getByText("Clear all"));

    expect(input).toHaveValue("");
    await waitFor(() => {
      expect(screen.queryByText("Clear all")).not.toBeInTheDocument();
    });
  });
});
