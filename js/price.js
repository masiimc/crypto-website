const slider = document.querySelector('#move');
const searchInput = document.querySelector('#coinSearch'); // Matches the ID added to the HTML input

/**
 * Fetches and renders trending coins for the "Top Mover" section.
 * Includes improved data mapping and error logging.
 */
function topMover() {
    slider.innerHTML = '<div style="color: white; padding: 20px;">Loading movers...</div>';
    
    axios.get(`https://api.coingecko.com/api/v3/search/trending`)
        .then(response => {
            let data = response.data.coins;
            slider.innerHTML = ''; // Clear loading text
            
            data.forEach((val, idx) => {
                if (idx < 5) {
                    slider.innerHTML += `
                    <div class="item">
                        <div class="image">
                            <figure>
                                <img src="${val.item.small}" alt="${val.item.name}">
                            </figure>
                        </div> 
                        <div class="rank">
                            <span>Rank</span>
                            <span>${val.item.market_cap_rank}</span>
                        </div>
                        <div class="name">
                            <strong>${val.item.name}</strong>
                            <span>${val.item.symbol}</span>
                        </div>
                    </div>`;
                }
            });
        })
        .catch(err => {
            console.error("Error fetching trending coins:", err);
            slider.innerHTML = '<div style="color: #ff4d4d; padding: 20px;">Trending data unavailable.</div>';
        });
}

/**
 * Real-time Search Logic.
 * Filters the table rows based on the user's input in the search field.
 */
if (searchInput) {
    searchInput.addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase();
        // Selects all rows generated in the table (must use the '.coin-row' class from the updated HTML)
        const rows = document.querySelectorAll('.coin-row');

        rows.forEach(row => {
            const coinName = row.querySelector('.name strong b').innerText.toLowerCase();
            const coinSymbol = row.querySelector('.name strong .symbol').innerText.toLowerCase();
            
            // Check if name or symbol matches search query
            if (coinName.includes(searchTerm) || coinSymbol.includes(searchTerm)) {
                row.style.display = 'flex';
            } else {
                row.style.display = 'none';
            }
        });
    });
}

/**
 * Animation and Carousel Logic.
 * Controls the sliding effect of the "Top Mover" gallery.
 */
function slides() {
    setTimeout(() => {
        if (slider) {
            slider.style.transform = 'translateX(-330px)';
        }
    }, 3000);
}

// Initial calls
topMover();

setTimeout(() => {
    slides();
    topMover();
    if (slider) {
        slider.style.transform = 'translateX(0px)';
    }
}, 6000);