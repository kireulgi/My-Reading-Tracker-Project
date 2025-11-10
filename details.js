document.addEventListener('DOMContentLoaded', () => {
    const params = new URLSearchParams(window.location.search);
    const bookKey = params.get('key');
    const origin = params.get('origin');

    buildDynamicNav(origin);

    if (bookKey) {
        fetchBookDetails(bookKey);
    } else {
        document.getElementById('details-content').innerHTML = '<h2>Error: No book selected.</h2>';
    }
});

async function fetchBookDetails(key) {
    const detailsDiv = document.getElementById('details-content');
    detailsDiv.innerHTML = '<h2>Loading...</h2>';

    try {
        const response = await fetch(`https://openlibrary.org${key}.json`);
        const data = await response.json();

        let description = 'No description available.';
        if (data.description) {
            description = (typeof data.description === 'string') ? data.description : data.description.value;
        }

        let subjects = 'No subjects listed.';
        if (data.subjects && data.subjects.length > 0) {
            subjects = data.subjects.slice(0, 5).join(', ');
        }
        
        let coverImg = 'https://via.placeholder.com/150x220.png?text=No+Cover';
        if (data.covers && data.covers.length > 0) {
            coverImg = `https://covers.openlibrary.org/b/id/${data.covers[0]}-L.jpg`; // 'L' for Large
        }

        let publishDate = 'N/A';
        if (data.first_publish_date) {
            publishDate = data.first_publish_date;
        }

        let firstSentence = 'N/A';
        if (data.first_sentence) {
            firstSentence = data.first_sentence.value;
        }

        detailsDiv.innerHTML = `
            <img src="${coverImg}" alt="${data.title} cover" class="details-cover">
            <h2>${data.title}</h2>
            
            <h3>First Publish Date</h3>
            <p>${publishDate}</p>

            <h3>Description</h3>
            <p>${description}</p>
            
            <h3>Subjects</h3>
            <p>${subjects}</p>

            <h3>First Sentence</h3>
            <p><em>"${firstSentence}"</em></p>
        `;

    } catch (error) {
        console.error('Error fetching details:', error);
        detailsDiv.innerHTML = '<h2>Error: Could not load book details.</h2>';
    }
}

function buildDynamicNav(origin) {
    const nav = document.getElementById('dynamic-nav');
    
    if (origin === 'search') {
        nav.innerHTML = `
            <button onclick="history.back()" class="nav-button">Back to Search Results</button>
            <h1>My Reading Tracker</h1>
            <a href="list.html" class="nav-button">My Reading List</a>`;
    } else {
  
        nav.innerHTML = `
            <a href="list.html" class="nav-button">Back to My Reading List</a>
            <h1>My Reading Tracker</h1>`;
    }
}
