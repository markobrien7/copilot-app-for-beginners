import { describe, expect, it } from "vitest";
import { filterBooks, type BookFiltersState } from "../App";
import { books } from "../data/books";

const defaultFilters: BookFiltersState = {
  searchTerm: "",
  selectedGenre: "all",
  readingStatus: "all"
};

describe("filterBooks", () => {
  it("matches title and author searches without depending on letter case", () => {
    const results = filterBooks(books, {
      ...defaultFilters,
      searchTerm: "hobbit"
    });

    expect(results.map((book) => book.title)).toEqual(["The Hobbit"]);
  });

  it("returns the same books for uppercase and lowercase searches", () => {
    const author = books[0].author;
    const titles = (searchTerm: string) =>
      filterBooks(books, { ...defaultFilters, searchTerm }).map((book) => book.title);

    expect(titles("HOBBIT")).toEqual(titles("hobbit"));
    expect(titles(author.toUpperCase())).toEqual(titles(author.toLowerCase()));
    expect(titles(author.toLowerCase()).length).toBeGreaterThan(0);
  });

  it("filters by genre and reading status together", () => {
    const results = filterBooks(books, {
      ...defaultFilters,
      selectedGenre: "Fantasy",
      readingStatus: "unread"
    });

    expect(results.map((book) => book.title)).toEqual(["The Night Circus"]);
  });
});
