let onConfirmAction = null;

document.addEventListener('DOMContentLoaded', loadList);

function loadList() {
    const listDiv = document.getElementById('myListDiv');
    let readingList = JSON.parse(localStorage.getItem('readingList')) || [];
    listDiv.innerHTML = '';

    if (readingList.length === 0) {
        listDiv.innerHTML = '<p>Your reading list is empty. Go to the search page to add books!</p>';
        return;
    }

  readingList.forEach((book, index) => {
        const bookElement = document.createElement('div');
        bookElement.className = 'list-item';
        const readCheckbox = `<input type="checkbox" ${book.isRead ? 'checked' : ''} onchange="toggleRead(${index})"> Mark as Read`;
        const safeTitle = book.title.replace(/"/g, '&quot;');
        bookElement.innerHTML = `
            <img src="https://covers.openlibrary.org/b/olid/${book.edition}-M.jpg" alt="${safeTitle} cover">

            <h3><a href="details.html?key=${book.key}&origin=list">${book.title}</a></h3>
            <p><strong>Author:</strong> ${book.author}</p>
            <p><strong>Published Year:</strong> ${book.year}</p>

            <label class="checkbox-label">
                ${readCheckbox}
            </label>

            <h4>My Summary:</h4>
            <textarea id="summary-${index}">${book.summary}</textarea>

            <div class="summary-buttons">
                                <button class="save-btn" onclick="saveChanges(${index})">Save Changes</button>
                <button class="cancel-btn" onclick="cancelChanges(${index})">Cancel</button>
            </div>

            <button class="delete-btn" onclick="deleteBook(${index})">Delete Book</button>`;
        listDiv.appendChild(bookElement);
    });
}

function toggleRead(index) {
    let readingList = JSON.parse(localStorage.getItem('readingList'));
    readingList[index].isRead = !readingList[index].isRead; 
    localStorage.setItem('readingList', JSON.stringify(readingList));
}

function saveChanges(index) {
    const newSummary = document.getElementById(`summary-${index}`).value;
    let readingList = JSON.parse(localStorage.getItem('readingList'));
    readingList[index].summary = newSummary;
    localStorage.setItem('readingList', JSON.stringify(readingList));
    showPopup('Your changes have been saved!');
}

function cancelChanges(index) {
    let readingList = JSON.parse(localStorage.getItem('readingList'));
    const originalSummary = readingList[index].summary;
    document.getElementById(`summary-${index}`).value = originalSummary;
}

function deleteBook(index) {
    const performDelete = () => {
        let readingList = JSON.parse(localStorage.getItem('readingList'));
        readingList.splice(index, 1); 
        localStorage.setItem('readingList', JSON.stringify(readingList));
        showPopup('Book deleted from your list!');
        loadList(); 
    };

    showConfirmPopup(
        'Are you sure you want to delete this book?',
        performDelete 
    );
}

function showPopup(message) {
    const popupBackdrop = document.getElementById('custom-popup-backdrop');
    const popupMessage = document.getElementById('custom-popup-message');
    const popupOkBtn = document.getElementById('custom-popup-ok-btn');
    const popupCancelBtn = document.getElementById('custom-popup-cancel-btn');

    if (popupBackdrop && popupMessage) {
        popupMessage.textContent = message;
        popupOkBtn.textContent = 'OK';
        popupOkBtn.style.background = '';
        popupCancelBtn.style.display = 'none';
        popupBackdrop.style.display = 'flex';
    }
}

function showConfirmPopup(message, callback) {
    const popupBackdrop = document.getElementById('custom-popup-backdrop');
    const popupMessage = document.getElementById('custom-popup-message');
    const popupOkBtn = document.getElementById('custom-popup-ok-btn');
    const popupCancelBtn = document.getElementById('custom-popup-cancel-btn');

    if (popupBackdrop && popupMessage) {
        popupMessage.textContent = message;
        popupOkBtn.textContent = 'Delete';
        popupOkBtn.style.background = '#dc3545';
        popupCancelBtn.style.display = 'inline-block';
        popupBackdrop.style.display = 'flex';
        onConfirmAction = callback;
    }
}
function closePopup() {
    const popupBackdrop = document.getElementById('custom-popup-backdrop');
    if (popupBackdrop) {
        popupBackdrop.style.display = 'none';
    }

    onConfirmAction = null;
}
document.addEventListener('DOMContentLoaded', () => {
    const popupOkBtn = document.getElementById('custom-popup-ok-btn');
    const popupCancelBtn = document.getElementById('custom-popup-cancel-btn');

    if (popupOkBtn) {
        popupOkBtn.addEventListener('click', () => {
            if (onConfirmAction) {
                onConfirmAction();
            }
            closePopup();
        });
    }
    if (popupCancelBtn) {
        popupCancelBtn.addEventListener('click', closePopup);
    }
});

