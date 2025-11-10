document.addEventListener('DOMContentLoaded', () => {

    const searchBtn = document.getElementById('searchBtn');
    searchBtn.addEventListener('click', searchAuthor);
    const readingListBtn = document.getElementById('readingListBtn');
    readingListBtn.addEventListener('click', showReadingList);
    const resultsDiv = document.getElementById('resultsDiv');
    resultsDiv.addEventListener('click', function(event) {
        
        if (event.target && event.target.classList.contains('add-btn')) {
            const book = {
                title: event.target.dataset.title,
                author: event.target.dataset.author,
                edition: event.target.dataset.edition,
                year: event.target.dataset.year,
                key: event.target.dataset.key,
                isRead: false,
                summary: '',
            };
            addBookToStorage(book);
        }
    });

    const genreBar = document.querySelector('.genre-bar');
    if (genreBar) {
        genreBar.addEventListener('click', function(event) {
            if (event.target && event.target.classList.contains('genre-btn')) {
                const genre = event.target.dataset.genre;
                searchByGenre(genre);
            }
        });
    }
})

async function searchAuthor() {
    const authorName = document.getElementById('authorName').value;
    const resultsDiv = document.getElementById('resultsDiv');
    resultsDiv.innerHTML = '<p style="grid-column: 1 / -1; text-align: center;">Searching...</p>';

    if (!authorName) {
        resultsDiv.innerHTML = '<p style="grid-column: 1 / -1; text-align: center;">Please enter an author or title.</p>';
        return;
    }

    try {
        const response = await fetch(`https://openlibrary.org/search.json?q=${authorName}&fields=key,title,author_name,first_publish_year,edition_key,ebook_access`);
        const data = await response.json();
        resultsDiv.innerHTML = '';
        if (data.docs.length === 0) {
            resultsDiv.innerHTML = '<p style="grid-column: 1 / -1; text-align: center;">No results found. Please try again.</p>';
            return;
        }

        data.docs.forEach(book => {
            let ebookStatus = 'No e-book available';
            if (book.ebook_access === 'borrowable' || book.ebook_access === 'full_access') {
                ebookStatus = 'E-book available';
            }

            const edition = book.edition_key ? book.edition_key[0] : 'N/A';
            const bookElement = document.createElement('div');
            bookElement.className = 'book-result';
            const safeTitle = book.title.replace(/"/g, '&quot;');

            bookElement.innerHTML = `
                <img src="https://covers.openlibrary.org/b/olid/${edition}-M.jpg" alt="${safeTitle} cover">
                <h3><a href="details.html?key=${book.key}&origin=search">${book.title}</a></h3>
                <p><strong>Author:</strong> ${book.author_name ? book.author_name.join(', ') : 'N/A'}</p>
                <p><strong>Edition:</strong> ${edition}</p>
                <p><strong>Published Year:</strong> ${book.first_publish_year || 'N/A'}</p>
                <p><strong>E-book:</strong> ${ebookStatus}</p>
                
                <button class="add-btn" 
                        data-title="${book.title}" 
                        data-author="${book.author_name ? book.author_name.join(', ') : 'N/A'}" 
                        data-edition="${edition}" 
                        data-year="${book.first_publish_year || 'N/A'}"
                        data-key="${book.key}">
                    Add to My Reading List
                </button>
            `;
            resultsDiv.appendChild(bookElement);
        });

    } catch (error) {
        console.error('Error fetching data:', error);
        resultsDiv.innerHTML = '<p style="grid-column: 1 / -1; text-align: center;">Error fetching data. Please try again.</p>';
    }
}

function addBookToStorage(book) {
    let readingList = JSON.parse(localStorage.getItem('readingList')) || [];
    readingList.push(book);
    localStorage.setItem('readingList', JSON.stringify(readingList));
    showPopup(`"${book.title}" was added to your reading list!`);
}

function showReadingList() {
    window.location.href = 'list.html';
}

function searchByGenre(genre) {
    const searchInput = document.getElementById('authorName');
    searchInput.value = `subject:${genre}`;
    document.getElementById('searchBtn').click();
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
function closePopup() {
    const popupBackdrop = document.getElementById('custom-popup-backdrop');
    if (popupBackdrop) {
        popupBackdrop.style.display = 'none';
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const popupOkBtn = document.getElementById('custom-popup-ok-btn');
    if (popupOkBtn) {
        popupOkBtn.addEventListener('click', closePopup);
    }
    
    const popupCancelBtn = document.getElementById('custom-popup-cancel-btn');
     if (popupCancelBtn) {
        popupCancelBtn.addEventListener('click', closePopup);
    }
});