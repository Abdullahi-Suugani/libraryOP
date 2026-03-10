
        class Book {
            constructor(title, author, year) {
                this._title = title;
                this._author = author;
                this._year = year
            }

            getDetails() {
                return `${this._title} by ${this._author} , published in ${this._year}`
            }
        }
        class Ebook extends Book {
            constructor(title, author, year, fileSizeBM) {
                super(title, author, year);
                this._fileSizebm = fileSizeBM
            }
            getDetails() {
                return `${this._title} by ${this._author} , published in ${this._year}; file size: ${this._fileSizebm}`
            }
        }



        const bookForm = document.getElementById('bookform');
        const bookType = document.getElementById('bookType');
        const fileSizeGroup = document.getElementById('fileSizeGroup');
        const library = document.getElementById('library');

        bookType.addEventListener('change', (e) => {

            if (bookType.value === 'Ebook') {
                fileSizeGroup.style.display = 'block';
            }
            else {
                fileSizeGroup.style.display = 'none';

            }
        });

        function displayBooks(book) {
            const div = document.createElement("div");
            div.textContent = book.getDetails();
            library.appendChild(div);
        }

        bookForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const title = bookForm.title.value.trim();
            const author = bookForm.author.value.trim();
            const year = bookForm.year.value;
            const type = bookForm.bookType.value;

            if (type === "book") {
                const book = new Book(title, author, year);
                displayBooks(book);

            } else if (type === "Ebook") {
                const fileSize = bookForm.fileSize.value;
                const ebook = new Ebook(title, author, year, fileSize);
                displayBooks(ebook);
            }
            bookForm.reset();
            fileSizeGroup.style.display = 'none';
        });

    