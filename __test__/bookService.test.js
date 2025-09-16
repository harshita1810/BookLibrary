const BookService = require("../bookService");

let service;

describe("BookService (In-Memory)", () => {
    beforeEach(() => {
        service = new BookService();
    });

    afterEach(() => {
        service = null;
    });

    test("should add a book successfully", () => {
        const result = service.addBook("Brave New World", "Aldous Huxley");
        expect(result).toBe("Book added successfully");
        expect(service.books.length).toBe(1);
    });

    test("should not add book without title", () => {
        expect(() => service.addBook("", "Author")).toThrow("Title and author required");
    });

    test("should not add book without author", () => {
        expect(() => service.addBook("Title", "")).toThrow("Title and author required");
    });

    test("should not add duplicate book", () => {
        service.addBook("Brave New World", "Aldous Huxley");
        expect(() => service.addBook("Brave New World", "Aldous Huxley")).toThrow("Book already exists");
    });

    test("should search books by title or author (case-insensitive)", () => {
        service.addBook("Brave New World", "Aldous Huxley");
        service.addBook("The Catcher in the Rye", "J.D. Salinger");
        let results = service.searchBooks("brave");
        expect(results).toHaveLength(1);
        expect(results[0].title).toBe("Brave New World");
        results = service.searchBooks("salinger");
        expect(results).toHaveLength(1);
        expect(results[0].author).toBe("J.D. Salinger");
    });

    test("should return empty array for empty search query", () => {
        service.addBook("Brave New World", "Aldous Huxley");
        expect(service.searchBooks("")).toEqual([]);
    });

});
