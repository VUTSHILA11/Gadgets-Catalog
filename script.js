
        // Gadget Data (from your provided snippet)
        const gadgets = [
            {
                id: 1,
                name: "Galaxy S23",
                type: "Smartphone",
                specs: {
                    RAM: "8GB",
                    Storage: "128GB",
                    Battery: "3900mAh",
                    Price: "R5799"
                },
                image: "images/Galaxy S23.jpg"
            },
            {
                id: 2,
                name: "MacBook Air M2",
                type: "Laptop",
                specs: {
                    RAM: "16GB",
                    Storage: "512GB SSD",
                    Battery: "18 hours",
                    Price: "R15999"
                },
                image: "images/MacBook Air M2.jpg"
            },
            {
                id: 3,
                name: "iPhone X",
                type: "Smartphone",
                specs: {
                    RAM: "8GB",
                    Storage: "128GB",
                    Battery: "4000mAh",
                    Price: "R14500"
                },
                image: "images/iPhone X.jpg"
            },
            {
                id: 4,
                name: "UltraBook Pro 14",
                type: "Laptop",
                specs: {
                    RAM: "16GB",
                    Storage: "512GB SSD",
                    Battery: "6000mAh",
                    Price: "R22000"
                },
                image: "images/UltraBook Pro 14.jpg"
            },
            {
                id: 5,
                name: "Chronos Smartwatch 7",
                type: "Smartwatch",
                specs: {
                    RAM: "1GB",
                    Storage: "32GB",
                    Battery: "300mAh",
                    Price: "R5530"
                },
                image: "images/Chronos Smartwatch 7.jpg"
            },
            {
                id: 6,
                name: "SonicPods Elite",
                type: "Earbuds",
                specs: {
                    RAM: "N/A (minimal/ integrated)",
                    Storage: "N/A (minimal/ integrated)",
                    Battery: "60mAh(buds) + 500mAh(case)", /* Corrected typo: Bettery -> Battery */
                    Price: "R2775",
                },
                image: "images/SonicPods Elite.jpg"
            },
            {
                id: 7,
                name: "Play Station 5 (PS5)",
                type: "Gaming Console",
                specs: {
                    RAM: "16GB GDDR6",
                    Storage: "1TBSSD",
                    Battery: "N/A (AC Powered)", /* Corrected typo: Bettery -> Battery */
                    Price: "R9230",
                },
                image: "images/Play Station 5 (PS5).jpg" // More relevant image link
            },
            {
                id: 8,
                name: "AuraTab 10.2",
                type: "Tablet",
                specs: {
                    RAM: "6GB",
                    Storage: "128GB",
                    Battery: "8000mAh", /* Corrected typo: Bettery -> Battery */
                    Price: "R8300",
                },
                image: "images/AuraTab 10.2.jpg"
            },
            {
                id: 9,
                name: "EchoSphere Smart Speaker",
                type: "Smart Home/ Audio",
                specs: {
                    RAM: "512MB",
                    Storage: "N/A (Cloud-based)",
                    Battery: "N/A (AC Powered, Portable models)", /* Corrected typo: modls -> models */
                    Price: "R1800",
                },
                image: "images/EchoSphere Smart Speaker.jpg"
            },
            {
                id: 10,
                name: "SkyHawk Drone 4K",
                type: "Drone / Camera",
                specs: {
                    RAM: "N/A (integrated flight controller memory)",
                    Storage: "64GB (for camera footage, often expandable)",
                    Battery: "3850mAh (approx. 30 minutes flight time)",
                    Price: "R12,950.00",
                },
                image: "images/SkyHawk Drone 4K.jpg"
            }
        ];

        // DOM Element References
        const searchInput = document.getElementById("searchInput");
        const resultsDiv = document.getElementById("results");
        const noResultsMessage = document.getElementById("no-results-message");
        const detailsDiv = document.getElementById("details");
        const favoritesList = document.getElementById("favoritesList");
        const noFavoritesMessageList = document.getElementById("no-favorites-message-list");
        const compareSelectionList = document.getElementById("compareSelectionList");
        const compareButton = document.getElementById("compareButton");
        const comparisonTableContainer = document.getElementById("comparisonTableContainer");
        const comparisonTable = document.getElementById("comparisonTable");
        const compareGadget1Header = document.getElementById("compareGadget1Header");
        const compareGadget2Header = document.getElementById("compareGadget2Header");

        // State Variables
        let currentDetailedGadget = null; // Stores the gadget currently shown in the details section
        let favorites = []; // Stores bookmarked gadget objects
        let selectedForComparison = []; // Stores gadget IDs for comparison (max 2)

        /**
         * Renders the list of gadgets in the search results section.
         * @param {Array} gadgetsToDisplay - An array of gadget objects to render.
         */
        function renderGadgetList(gadgetsToDisplay) {
            console.log('renderGadgetList called with', gadgetsToDisplay.length, 'items.');
            resultsDiv.innerHTML = ''; // Clear previous results
            if (gadgetsToDisplay.length === 0) {
                console.log('No items to display, showing no results message.');
                noResultsMessage.classList.remove('hidden');
                return;
            } else {
                noResultsMessage.classList.add('hidden');
            }

            gadgetsToDisplay.forEach(gadget => {
                const gadgetCard = document.createElement('div');
                gadgetCard.className = 'gadget-card'; // Apply custom card styling
                gadgetCard.innerHTML = `
                    <h3 class="text-lg font-semibold text-indigo-700">${gadget.name}</h3>
                    <p class="text-sm text-gray-600">${gadget.specs.RAM}, ${gadget.specs.Storage}</p>
                    <label class="inline-flex items-center text-sm text-gray-700 mt-2">
                        <input type="checkbox" data-gadget-id="${gadget.id}" class="compare-checkbox form-checkbox h-4 w-4 text-indigo-600 rounded">
                        <span class="ml-2">Compare</span>
                    </label>
                `;
                // Add event listener to show details when clicking the card (but not the checkbox)
                gadgetCard.addEventListener('click', (event) => {
                    if (!event.target.classList.contains('compare-checkbox')) {
                        showDetails(gadget.id);
                    }
                });

                // Add event listener for the compare checkbox
                const checkbox = gadgetCard.querySelector('.compare-checkbox');
                checkbox.addEventListener('change', handleCompareCheckboxChange);

                resultsDiv.appendChild(gadgetCard);
                // console.log('Appended gadget card for:', gadget.name); // Uncomment for very detailed debugging
            });
            console.log('Finished rendering gadget list.');
        }

        /**
         * Performs the search functionality.
         * Filters gadgets based on the search input and renders the results.
         */
        function searchGadgets() {
            console.log('Search function called.');
            const searchTerm = searchInput.value.toLowerCase().trim();
            console.log('Search term:', searchTerm);
            const filteredGadgets = gadgets.filter(gadget => {
                const matches = gadget.name.toLowerCase().includes(searchTerm) ||
                                gadget.type.toLowerCase().includes(searchTerm);
                // console.log(`Checking ${gadget.name}: matches=${matches}`); // Uncomment for very detailed debugging
                return matches;
            });
            console.log('Filtered gadgets count:', filteredGadgets.length);
            renderGadgetList(filteredGadgets);
        }

        /**
         * Displays the detailed information for a specific gadget.
         * @param {number} id - The ID of the gadget to display.
         */
        function showDetails(id) {
            const gadget = gadgets.find(g => g.id === id);
            if (!gadget) {
                detailsDiv.innerHTML = '<p class="text-red-500 text-center">Gadget not found!</p>';
                return;
            }

            currentDetailedGadget = gadget; // Set the current detailed gadget for bookmark/print

            detailsDiv.innerHTML = `
                <img src="${gadget.image}" alt="${gadget.name}" />
                <h3 class="text-xl font-bold text-indigo-700">${gadget.name}</h3>
                <p><strong>Type:</strong> ${gadget.type}</p>
                <p><strong>RAM:</strong> ${gadget.specs.RAM}</p>
                <p><strong>Storage:</strong> ${gadget.specs.Storage}</p>
                <p><strong>Battery:</strong> ${gadget.specs.Battery}</p>
                <p class="text-lg font-bold text-green-600"><strong>Price:</strong> ${gadget.specs.Price}</p>
                <div class="action-btns">
                    <button id="bookmarkBtn" class="btn btn-secondary">Bookmark</button>
                    <button id="addCompareBtn" class="btn btn-secondary hidden">Add to Compare</button> <!-- This button is now handled by checkboxes -->
                    <button id="printSpecsBtn" class="btn btn-outline">Print Specs</button>
                </div>
            `;

            // Add event listeners for the buttons in the details section
            document.getElementById('bookmarkBtn').addEventListener('click', () => bookmark(currentDetailedGadget.id));
            document.getElementById('printSpecsBtn').addEventListener('click', printSpecs);

            // Update bookmark button state after rendering details
            updateBookmarkButtonState();
        }

        /**
         * Adds a gadget to the favorites list.
         * @param {number} gadgetId - The ID of the gadget to bookmark.
         */
        function bookmark(gadgetId) {
            const gadgetToAdd = gadgets.find(g => g.id === gadgetId);
            if (gadgetToAdd && !favorites.some(fav => fav.id === gadgetId)) {
                favorites.push(gadgetToAdd);
                renderFavorites();
                updateBookmarkButtonState(); // Update the button in details view
            }
        }

        /**
         * Renders the list of bookmarked gadgets in the favorites section.
         */
        function renderFavorites() {
            favoritesList.innerHTML = ''; // Clear previous list items
            if (favorites.length === 0) {
                noFavoritesMessageList.classList.remove('hidden');
                favoritesList.appendChild(noFavoritesMessageList); // Re-append if no favorites
            } else {
                noFavoritesMessageList.classList.add('hidden');
                favorites.forEach(gadget => {
                    const li = document.createElement("li");
                    li.innerHTML = `
                        <span>${gadget.name}</span>
                        <button class="remove-btn" data-gadget-id="${gadget.id}">Remove</button>
                    `;
                    favoritesList.appendChild(li);
                });
            }

            // Add event listeners for remove buttons
            document.querySelectorAll('#favoritesList .remove-btn').forEach(button => {
                button.addEventListener('click', (event) => {
                    const gadgetIdToRemove = parseInt(event.target.dataset.gadgetId);
                    removeFavorite(gadgetIdToRemove);
                });
            });
        }

        /**
         * Removes a gadget from the favorites list.
         * @param {number} gadgetId - The ID of the gadget to remove.
         */
        function removeFavorite(gadgetId) {
            favorites = favorites.filter(fav => fav.id !== gadgetId);
            renderFavorites();
            if (currentDetailedGadget && currentDetailedGadget.id === gadgetId) {
                updateBookmarkButtonState(); // Re-enable bookmark button if the removed item was the current detailed gadget
            }
        }

        /**
         * Updates the text and style of the bookmark button based on whether the current gadget is favorited.
         */
        function updateBookmarkButtonState() {
            const bookmarkBtn = document.getElementById('bookmarkBtn');
            if (bookmarkBtn && currentDetailedGadget) {
                const isBookmarked = favorites.some(fav => fav.id === currentDetailedGadget.id);
                if (isBookmarked) {
                    bookmarkBtn.textContent = 'Bookmarked';
                    bookmarkBtn.classList.remove('btn-secondary');
                    bookmarkBtn.classList.add('btn-outline');
                    bookmarkBtn.disabled = true;
                } else {
                    bookmarkBtn.textContent = 'Bookmark';
                    bookmarkBtn.classList.remove('btn-outline');
                    bookmarkBtn.classList.add('btn-secondary');
                    bookmarkBtn.disabled = false;
                }
            }
        }

        /**
         * Handles the change event for compare checkboxes.
         * Limits selection to two gadgets and updates the compare button state.
         * @param {Event} event - The change event object.
         */
        function handleCompareCheckboxChange(event) {
            const checkbox = event.target;
            const gadgetId = parseInt(checkbox.dataset.gadgetId);

            if (checkbox.checked) {
                if (selectedForComparison.length < 2) {
                    selectedForComparison.push(gadgetId);
                } else {
                    // If more than 2 are selected, uncheck the oldest one and add the new one
                    const oldestSelectedId = selectedForComparison.shift(); // Remove the first element
                    const oldestCheckbox = document.querySelector(`.compare-checkbox[data-gadget-id="${oldestSelectedId}"]`);
                    if (oldestCheckbox) {
                        oldestCheckbox.checked = false;
                    }
                    selectedForComparison.push(gadgetId);
                }
            } else {
                selectedForComparison = selectedForComparison.filter(id => id !== gadgetId);
            }
            updateCompareButtonState();
            renderSelectedForComparison();
        }

        /**
         * Updates the state (enabled/disabled) of the compare button.
         */
        function updateCompareButtonState() {
            if (selectedForComparison.length === 2) {
                compareButton.disabled = false;
                compareButton.classList.remove('btn-secondary');
                compareButton.classList.add('btn-primary');
            } else {
                compareButton.disabled = true;
                compareButton.classList.remove('btn-primary');
                compareButton.classList.add('btn-secondary');
            }
        }

        /**
         * Renders the list of gadgets currently selected for comparison.
         */
        function renderSelectedForComparison() {
            compareSelectionList.innerHTML = '';
            if (selectedForComparison.length === 0) {
                const message = document.createElement('p');
                message.className = 'text-gray-500 text-center';
                message.textContent = 'Select up to two gadgets to compare.';
                compareSelectionList.appendChild(message);
            } else {
                selectedForComparison.forEach(gadgetId => {
                    const gadget = gadgets.find(g => g.id === gadgetId);
                    if (gadget) {
                        const listItem = document.createElement('div');
                        listItem.className = 'bg-blue-50 p-2 rounded-lg text-blue-800 text-sm font-medium';
                        listItem.textContent = gadget.name;
                        compareSelectionList.appendChild(listItem);
                    }
                });
            }
        }
        /**
         * Generates and displays the comparison table for the two selected gadgets.
         */
        function generateComparisonTable() {
            console.log('generateComparisonTable called.');
            console.log('selectedForComparison:', selectedForComparison);

            if (selectedForComparison.length !== 2) {
                alert('Please select exactly two gadgets to compare.'); // This alert should show if not 2
                console.log('Not exactly two gadgets selected.');
                return;
            }

            const gadget1 = gadgets.find(g => g.id === selectedForComparison[0]);
            const gadget2 = gadgets.find(g => g.id === selectedForComparison[1]);

            console.log('Gadget 1 found:', gadget1 ? gadget1.name : 'Not found');
            console.log('Gadget 2 found:', gadget2 ? gadget2.name : 'Not found');

            if (!gadget1 || !gadget2) {
                alert('Selected gadgets not found.');
                return;
            }

            comparisonTableContainer.classList.remove('hidden');
            const tbody = comparisonTable.querySelector('tbody');
            tbody.innerHTML = ''; // Clear previous table rows

            compareGadget1Header.textContent = gadget1.name;
            compareGadget2Header.textContent = gadget2.name;

            const featuresToCompare = [
                { name: 'Price', key: 'Price', format: (val) => val }, // Price is already formatted in specs
                { name: 'RAM', key: 'RAM' },
                { name: 'Storage', key: 'Storage' },
                { name: 'Battery', key: 'Battery' }
            ];

            featuresToCompare.forEach(feature => {
                const row = document.createElement('tr');
                // Ensure specs properties are accessed correctly (gadget.specs.RAM, etc.)
                const val1 = gadget1.specs[feature.key];
                const val2 = gadget2.specs[feature.key];

                console.log(`Comparing feature "${feature.name}": Gadget1=${val1}, Gadget2=${val2}`);

                row.innerHTML = `
                    <td>${feature.name}</td>
                    <td>${feature.format ? feature.format(val1) : val1}</td>
                    <td>${feature.format ? feature.format(val2) : val2}</td>
                `;
                tbody.appendChild(row);
            });
            console.log('Comparison table generated and displayed.');
        }

        /**
         * Initiates the printing of the current gadget detail section.
         */
        function printSpecs() {
            if (currentDetailedGadget) {
                window.print();
            } else {
                alert('Please select a gadget to view its details before printing.');
            }
        }

        // Initial render on page load
        document.addEventListener('DOMContentLoaded', () => {
            renderGadgetList(gadgets); // Display all gadgets initially
            renderFavorites(); // Display any saved favorites (will be empty initially)
            renderSelectedForComparison(); // Display selected for comparison (will be empty initially)
            updateCompareButtonState(); // Ensure compare button is disabled
        });

        // Event Listeners for main actions
        searchInput.addEventListener('keyup', (event) => {
            if (event.key === 'Enter') {
                searchGadgets();
            }
        });
        compareButton.addEventListener('click', generateComparisonTable);
    