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
        db.saveBook.mockReturnValue({ title: "Fahrenheit 451", author: "Ray Bradbury", borrowed: false });
        const result = service.addBook("Fahrenheit 451", "Ray Bradbury");
        expect(result).toBe("Book added successfully");
        expect(db.saveBook).toHaveBeenCalledWith({ title: "Fahrenheit 451", author: "Ray Bradbury", borrowed: false });
    });

    test("should not add book without title", () => {
        expect(() => service.addBook("", "Author")).toThrow("Title and author required");
    });

    test("should not add book without author", () => {
        expect(() => service.addBook("Title", "")).toThrow("Title and author required");
    });

    test("should not add duplicate book", () => {
        db.findBook.mockReturnValue({ title: "Fahrenheit 451", author: "Ray Bradbury", borrowed: false });
        expect(() => service.addBook("Fahrenheit 451", "Ray Bradbury")).toThrow("Book already exists");
    });

    test("should search books by title or author (case-insensitive)", () => {
        db.searchBooks.mockReturnValue([
            { title: "Fahrenheit 451", author: "Ray Bradbury", borrowed: false },
            { title: "The Great Gatsby", author: "F. Scott Fitzgerald", borrowed: false }
        ]);
        const results = service.searchBooks("fahrenheit");
        expect(results).toHaveLength(2);
        expect(results[0].title).toBe("Fahrenheit 451");
    });

    test("should return empty array for empty search query", () => {
        db.searchBooks.mockReturnValue([]);
        expect(service.searchBooks("")).toEqual([]);
    });

    // Integration test: add -> borrow -> return -> search
    test("integration: add, borrow, return, search", () => {
        // Add book
        db.findBook.mockReturnValue(undefined);
        db.saveBook.mockReturnValue({ title: "The Great Gatsby", author: "F. Scott Fitzgerald", borrowed: false });
        service.addBook("The Great Gatsby", "F. Scott Fitzgerald");

        // Borrow book
        db.findBookByTitle.mockReturnValue({ title: "The Great Gatsby", author: "F. Scott Fitzgerald", borrowed: false });
        service.borrowBook("The Great Gatsby");
        expect(db.findBookByTitle).toHaveBeenCalledWith("The Great Gatsby");

        // Return book
        db.findBookByTitle.mockReturnValue({ title: "The Great Gatsby", author: "F. Scott Fitzgerald", borrowed: true });
        service.returnBook("The Great Gatsby");
        expect(db.findBookByTitle).toHaveBeenCalledWith("The Great Gatsby");

        // Search book
        db.searchBooks.mockReturnValue([{ title: "The Great Gatsby", author: "F. Scott Fitzgerald", borrowed: false }]);
        const results = service.searchBooks("gatsby");
        expect(results).toHaveLength(1);
        expect(results[0].title).toBe("The Great Gatsby");
        expect(results[0].borrowed).toBe(false);
    });

});
