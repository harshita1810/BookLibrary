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
        const result = service.addBook("The Hobbit", "J.R.R. Tolkien");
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
        service.addBook("The Hobbit", "J.R.R. Tolkien");
        expect(() => service.addBook("The Hobbit", "J.R.R. Tolkien")).toThrow("Book already exists");
    });



    test("should search books by title or author (case-insensitive)", () => {
        service.addBook("The Hobbit", "J.R.R. Tolkien");
        service.addBook("Dune", "Frank Herbert");
        let results = service.searchBooks("hobbit");
        expect(results).toHaveLength(1);
        expect(results[0].title).toBe("The Hobbit");
        results = service.searchBooks("frank");
        expect(results).toHaveLength(1);
        expect(results[0].author).toBe("Frank Herbert");
    });

    test("should return empty array for empty search query", () => {
        service.addBook("The Hobbit", "J.R.R. Tolkien");
        expect(service.searchBooks("")).toEqual([]);
    });


});
