
const BookServiceWithDB = require("../bookServiceWithDB");
const db = require("../db");

jest.mock("../db");

let service;

describe("BookServiceWithDB (Mocked DB)", () => {
    beforeEach(() => {
        service = new BookServiceWithDB();
        jest.clearAllMocks();
    });

    afterEach(() => {
        service = null;
    });

    test("should add a book successfully", () => {
        db.findBook.mockReturnValue(undefined);
        db.saveBook.mockReturnValue({ title: "The Hobbit", author: "J.R.R. Tolkien", borrowed: false });
        const result = service.addBook("The Hobbit", "J.R.R. Tolkien");
        expect(result).toBe("Book added successfully");
        expect(db.saveBook).toHaveBeenCalledWith({ title: "The Hobbit", author: "J.R.R. Tolkien", borrowed: false });
    });

    test("should not add book without title", () => {
        expect(() => service.addBook("", "Author")).toThrow("Title and author required");
    });

    test("should not add book without author", () => {
        expect(() => service.addBook("Title", "")).toThrow("Title and author required");
    });

    test("should not add duplicate book", () => {
        db.findBook.mockReturnValue({ title: "The Hobbit", author: "J.R.R. Tolkien", borrowed: false });
        expect(() => service.addBook("The Hobbit", "J.R.R. Tolkien")).toThrow("Book already exists");
    });



    test("should search books by title or author (case-insensitive)", () => {
        db.searchBooks.mockReturnValue([
            { title: "The Hobbit", author: "J.R.R. Tolkien", borrowed: false },
            { title: "Dune", author: "Frank Herbert", borrowed: false }
        ]);
        const results = service.searchBooks("hobbit");
        expect(results).toHaveLength(2);
        expect(results[0].title).toBe("The Hobbit");
    });

    test("should return empty array for empty search query", () => {
        db.searchBooks.mockReturnValue([]);
        expect(service.searchBooks("")).toEqual([]);
    });

    // Integration test: add -> borrow -> return -> search
    test("integration: add, borrow, return, search", () => {
        // Add book
        db.findBook.mockReturnValue(undefined);
        db.saveBook.mockReturnValue({ title: "Dune", author: "Frank Herbert", borrowed: false });
        service.addBook("Dune", "Frank Herbert");

        // Borrow book
        db.findBookByTitle.mockReturnValue({ title: "Dune", author: "Frank Herbert", borrowed: false });
        service.borrowBook("Dune");
        expect(db.findBookByTitle).toHaveBeenCalledWith("Dune");

        // Return book
        db.findBookByTitle.mockReturnValue({ title: "Dune", author: "Frank Herbert", borrowed: true });
        service.returnBook("Dune");
        expect(db.findBookByTitle).toHaveBeenCalledWith("Dune");

        // Search book
        db.searchBooks.mockReturnValue([{ title: "Dune", author: "Frank Herbert", borrowed: false }]);
        const results = service.searchBooks("dune");
        expect(results).toHaveLength(1);
        expect(results[0].title).toBe("Dune");
        expect(results[0].borrowed).toBe(false);
    });

});
