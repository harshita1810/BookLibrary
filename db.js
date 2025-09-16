let books = [];

function findBook(title, author) {
    return books.find(
        b => b.title.toLowerCase() === title.toLowerCase() && b.author.toLowerCase() === author.toLowerCase()
    );
}

function findBookByTitle(title) {
    return books.find(b => b.title.toLowerCase() === title.toLowerCase());
}

function saveBook(book) {
    books.push(book);
    return book;
}



function searchBooks(query) {
    const q = query.toLowerCase();
    return books.filter(
        b => b.title.toLowerCase().includes(q) || b.author.toLowerCase().includes(q)
    );
}

function resetDB() {
    books = [];
}

module.exports = {
    findBook,
    findBookByTitle,
    saveBook,
    searchBooks,
    resetDB
};
