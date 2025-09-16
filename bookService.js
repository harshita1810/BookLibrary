class BookService {
    constructor() {
        this.books = [];
    }

    addBook(title, author) {
        if (!title || !author) {
            throw new Error("Title and author required");
        }
        const exists = this.books.some(
            b => b.title.toLowerCase() === title.toLowerCase() && b.author.toLowerCase() === author.toLowerCase()
        );
        if (exists) {
            throw new Error("Book already exists");
        }
        const book = { title, author, borrowed: false };
        this.books.push(book);
        return "Book added successfully";
    }

    borrowBook(title) {
        const book = this.books.find(b => b.title.toLowerCase() === title.toLowerCase());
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
        const book = this.books.find(b => b.title.toLowerCase() === title.toLowerCase());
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
        const q = query.toLowerCase();
        return this.books.filter(
            b => b.title.toLowerCase().includes(q) || b.author.toLowerCase().includes(q)
        );
    }
}

module.exports = BookService;
