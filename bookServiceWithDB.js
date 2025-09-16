const db = require("./db");

class BookServiceWithDB {
    addBook(title, author) {
        if (!title || !author) {
            throw new Error("Title and author required");
        }
        const exists = db.findBook(title, author);
        if (exists) {
            throw new Error("Book already exists");
        }
        db.saveBook({ title, author, borrowed: false });
        return "Book added successfully";
    }

    borrowBook(title) {
        const book = db.findBookByTitle(title);
        if (!book) {
            throw new Error("Book not found");
        }
        if (book.borrowed) {
            throw new Error("Book already borrowed");
        }
        book.borrowed = true;
        return "Book borrowed successfully";
    }

    returnBook(title) {
        const book = db.findBookByTitle(title);
        if (!book) {
            throw new Error("Book not found");
        }
        if (!book.borrowed) {
            throw new Error("Book was not borrowed");
        }
        book.borrowed = false;
        return "Book returned successfully";
    }

    searchBooks(query) {
        if (!query) return [];
        return db.searchBooks(query);
    }
}

module.exports = BookServiceWithDB;
