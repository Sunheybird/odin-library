const myLibrary = [];

function Book(title = 'unknown', author = 'unknown', page = '0', read = false) { //set default value
    this.ID = crypto.randomUUID();
    this.title = title;
    this.author = author;
    this.page = page;
    this.read = read;
}

//toggleRead

Book.prototype.toggleRead = function() {
    this.read = !this.read;
};

function addBookToLibrary(title, author, page, read) {
    const newBook = new Book(title, author, page, read);
    myLibrary.push(newBook);
}

//store new book from input to library//

const form = document.querySelector('#newBook-form');
const title = document.querySelector('#title');
const author = document.querySelector('#author');
const page = document.querySelector('#page');
const read = document.querySelector('#read');

form.addEventListener("submit", (event)=>{
        event.preventDefault();
        addBookToLibrary(title.value, author.value, page.value, read.checked); //use .value to obtain the input value//
        updateBookGrid();
        dialog.close();
    }
)

//open & close dialog//

const newBookBtn = document.querySelector('#newBookBtn');
const dialog = document.querySelector('dialog');
const closeBtn = document.querySelector('#closeBtn');

newBookBtn.addEventListener('click', () => {
    dialog.showModal();
});

closeBtn.addEventListener('click', ()=>{
    dialog.close();
});

//create one book card//

const container = document.querySelector('.container');

const createBookCard = (book)=> {
    const bookCard = document.createElement('div');
    const title = document.createElement('p');
    const author = document.createElement('p');
    const page = document.createElement('p');
    const readBtn = document.createElement('button');
    const removeBtn = document.createElement('button');

    title.textContent = `"${book.title}"`;
    author.textContent = book.author;
    page.textContent = `${book.page} pages`;

    bookCard.classList.add('bookCard');
    readBtn.classList.add('btn');
    removeBtn.classList.add('btn');

    removeBtn.textContent = 'remove';

    removeBtn.dataset.id = book.ID;

    removeBtn.addEventListener('click', () =>{
        //find the book using the id -> remove it from the array -> update book card
        const index = myLibrary.findIndex(
            book => book.ID === removeBtn.dataset.id //if can't find a match, index = -1
        );

        if (index !== -1) { 
            myLibrary.splice(index, 1); //remove one item starting from index position
        }

        updateBookGrid();

        /*
        filter way: need to declare myLibrary as let

        myLibrary = myLibrary.filter((x)=> x.ID !== removeBtn.dataset.id); //filter => keep
        updateBookGrid();
        */
    });


    readStatus(book, readBtn);

    readBtn.addEventListener('click',() =>{
        book.toggleRead();
        readBtn.innerHTML = '';
        readBtn.classList.add('btn');
        readStatus(book, readBtn);
    });

    bookCard.appendChild(title);
    bookCard.appendChild(author);
    bookCard.appendChild(page);
    bookCard.appendChild(readBtn);
    bookCard.appendChild(removeBtn);
    container.appendChild(bookCard);

}

//reset book grid

const resetBookGrid = () =>{
    container.innerHTML = '';
}

//update book grid

const updateBookGrid = () =>{
    resetBookGrid();
    for(var i=0;i < myLibrary.length;i++){
        createBookCard(myLibrary[i]);
    }
}

//see read status

    const readStatus = (book, readBtn) =>{
        readBtn.textContent = book.read ? "Read" : "Not Yet Finished"; //? : is ternary operator
        readBtn.classList.toggle('btn-light-green', book.read);
        readBtn.classList.toggle('btn-light-red', !book.read);
    }
