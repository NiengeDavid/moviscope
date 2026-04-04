import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import MovieCard from "@/components/MovieCard";
import type { TMDBMovie } from "@/types/tmdb";

const mockMovie: TMDBMovie = {
  id: 27205,
  title: "Inception",
  overview:
    "A thief who steals corporate secrets through dream-sharing technology.",
  poster_path: "/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg",
  backdrop_path: "/s3TBrRGB1iav7gFOCNx3H31MoES.jpg",
  release_date: "2010-07-16",
  vote_average: 8.4,
  vote_count: 35000,
  genre_ids: [28, 878, 12],
  popularity: 120.5,
};

const mockMovieNoPoster: TMDBMovie = {
  ...mockMovie,
  id: 99999,
  title: "Mystery Film",
  poster_path: null,
};

describe("MovieCard", () => {
  it("renders title, year and rating correctly", () => {
    render(<MovieCard movie={mockMovie} />);

    expect(screen.getByText("Inception")).toBeInTheDocument();
    expect(screen.getByText("2010")).toBeInTheDocument();
    expect(screen.getByText("⭐ 8.4")).toBeInTheDocument();
  });

  it("renders the poster image with correct alt text", () => {
    render(<MovieCard movie={mockMovie} />);

    const img = screen.getByRole("img", { name: /inception poster/i });
    expect(img).toBeInTheDocument();
    expect(img).toHaveAttribute(
      "src",
      expect.stringContaining("9gk7adHYeDvHkCSEqAvQNLV5Uge"),
    );
  });

  it("renders fallback with first letter of title when poster is missing", () => {
    render(<MovieCard movie={mockMovieNoPoster} />);

    // No img element when poster_path is null
    expect(screen.queryByRole("img")).not.toBeInTheDocument();
    // Fallback shows first letter
    expect(screen.getByText("M")).toBeInTheDocument();
  });

  it("renders a link to the correct movie detail route", () => {
    render(<MovieCard movie={mockMovie} />);

    const link = screen.getByRole("link");
    expect(link).toHaveAttribute("href", "/movies/27205");
  });

  it("renders the movie overview", () => {
    render(<MovieCard movie={mockMovie} />);

    expect(
      screen.getByText(/A thief who steals corporate secrets/i),
    ).toBeInTheDocument();
  });

  it("shows N/A when release_date is missing", () => {
    render(<MovieCard movie={{ ...mockMovie, release_date: "" }} />);
    expect(screen.getByText("N/A")).toBeInTheDocument();
  });
});
