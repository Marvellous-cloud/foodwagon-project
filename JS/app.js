    function orderFood() {
        alert("Your order has been placed successfully!");
    }
    function findFood() {
        let address = document.querySelector(".input-area input").value;

        if(address === ""){
            alert("Please enter your address.");
        }else{
            alert("Searching food near " + address);
        }
    }

    // SEARCH FOOD
    function searchFood() {
        var searchInput = document.querySelector('.search-food-nav input');
        var searchTerm = searchInput.value;
        
        if (searchTerm === '') {
            alert('Please enter a food to search');
        } else {
            alert('Searching for: ' + searchTerm);
        }
    }

    // ORDER NOW
    function orderFood(button) {
        var foodBox = button.parentElement;
        var foodName = foodBox.querySelector('h3').innerText;
        
        alert('Added ' + foodName + ' to cart!');
        
        button.innerText = 'Added!';
        button.style.backgroundColor = '#4CAF50';
        
        setTimeout(function() {
            button.innerText = 'Order now';
            button.style.backgroundColor = '#f17228';
        }, 1000);
    }

    // FIND FOOD
    function findFood() {
        var addressInput = document.querySelector('.input-area input');
        var address = addressInput.value;
        
        if (address === '') {
            alert('Please enter your address');
        } else {
            alert('Finding restaurants near: ' + address);
        }
    }

    // SUBSCRIBE
    function subscribeNewsletter() {
        var emailInput = document.querySelector('.email-input-wrapper input');
        var email = emailInput.value;
        
        if (email === '') {
            alert('Please enter your email');
        } else if (email.indexOf('@') === -1) {
            alert('Please enter a valid email');
        } else {
            alert('Subscribed with: ' + email);
            emailInput.value = '';
        }
    }

    // VIEW ALL RESTAURANTS
    function viewAll() {
        alert('Showing all restaurants!');
    }

    // SCROLL TO TOP
    function scrollToTop() {
        window.scrollTo(0, 0);
    }

    // ========================================
    // CONNECT BUTTONS TO FUNCTIONS
    // ========================================

    // Search button
    var searchIcon = document.querySelector('.search-food-nav i');
    if (searchIcon) {
        searchIcon.addEventListener('click', searchFood);
    }

    // Search input (press Enter)
    var searchInput = document.querySelector('.search-food-nav input');
    if (searchInput) {
        searchInput.addEventListener('keypress', function(event) {
            if (event.key === 'Enter') {
                searchFood();
            }
        });
    }

    // Order buttons
    var orderButtons = document.querySelectorAll('.popular-box button');
    for (var i = 0; i < orderButtons.length; i++) {
        orderButtons[i].addEventListener('click', function() {
            orderFood(this);
        });
    }

    // Find Food button
    var findBtn = document.querySelector('.Btn1');
    if (findBtn) {
        findBtn.addEventListener('click', findFood);
    }

    // Subscribe button
    var subscribeBtn = document.querySelector('.email-box button');
    if (subscribeBtn) {
        subscribeBtn.addEventListener('click', subscribeNewsletter);
    }

    // View All button
    var viewBtn = document.querySelector('.view-all-btn');
    if (viewBtn) {
        viewBtn.addEventListener('click', viewAll);
    }

    
    // SCROLL TO TOP BUTTON
   

    // Create the button
    var scrollBtn = document.createElement('button');
    scrollBtn.innerHTML = '↑';
    scrollBtn.style.position = 'fixed';
    scrollBtn.style.bottom = '30px';
    scrollBtn.style.right = '30px';
    scrollBtn.style.backgroundColor = '#ffb30e';
    scrollBtn.style.color = 'white';
    scrollBtn.style.border = 'none';
    scrollBtn.style.borderRadius = '50%';
    scrollBtn.style.width = '50px';
    scrollBtn.style.height = '50px';
    scrollBtn.style.fontSize = '24px';
    scrollBtn.style.cursor = 'pointer';
    scrollBtn.style.display = 'none';
    scrollBtn.style.zIndex = '999';
    scrollBtn.style.boxShadow = '0 5px 20px rgba(255, 179, 14, 0.4)';
    document.body.appendChild(scrollBtn);

    scrollBtn.addEventListener('click', scrollToTop);