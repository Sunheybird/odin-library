# odin-library
Things I have to do:

2. make a function that creates a book, and a function that adds a book to library: finished.

3. function that loops through array and display each book: finished.

4. new book btn that open a dialog and a form inside:
finished it, maybe should learn event.preventDefault().

5. how to remove book: finished.

6. how to change status of read: finished.

---

Things I've learnt:

3. reset grid

container.innerHTML = ''

4. dialog tag in html

dialog.showModal() in js to show the modal, dialog.show() opens a dialog.
dialog.close() means close.
open attribute means turn it into a dialog. (not commonly use)

4. submit event

submit event means enter or click the submit btn. you should close the dialog after submit. 

5. data-attribute

use data-attribute to link the id so you can find it through array function.

book.dataset.id = book.ID; //to set data-attribute

method 1: findIndex() and splice()
method 2: filter //need declare the array using let

6. change status

use classList.toggle('red',book.read) //if book.read is true, add 'red'.

More features:

-empty the form after submitted