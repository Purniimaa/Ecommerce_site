class Store {
    constructor() {
        this.products = [];
        this.wishlist = [];
    }

    addProduct(product) {
        const id = Date.now() + Math.floor(Math.random() * 1000);
        this.products.push({ id, ...product });
        return id;
    }

    addToWishlist(id) {
        const product = this.products.find(p => p.id === id);
        if (!product) return alert("Product not found!");
        if (this.wishlist.find(p => p.id === id)) return alert("Product already in wishlist!");

        this.wishlist.push(product);
        this.displayWishlist();
        alert(`${product.name} added to wishlist!`);
    }

    removeFromWishlist(id) {
        this.wishlist = this.wishlist.filter(p => p.id !== id);
        this.displayWishlist();
    }

    displayProducts() {
        const container = document.getElementById('products');
        container.innerHTML = '';

        this.products.forEach(p => {
            const div = document.createElement('div');
            div.className = 'product';
            div.innerHTML = `
                <h3>${p.name}</h3>
                <p>Price: Rs.${p.price}</p>
                <button onclick="store.addToWishlist(${p.id})">Add to Wishlist</button>
            `;
            container.appendChild(div);
        });
    }

    displayWishlist() {
        const container = document.getElementById('wishlist');
        container.innerHTML = '';

        if (!this.wishlist.length) {
            container.innerHTML = '<p>No items in wishlist.</p>';
            return;
        }

        this.wishlist.forEach(p => {
            const div = document.createElement('div');
            div.className = 'wishlist-item';
            div.innerHTML = `
                <h3>${p.name}</h3>
                <p>Price: Rs.${p.price}</p>
                <button onclick="store.removeFromWishlist(${p.id})">Remove</button>
            `;
            container.appendChild(div);
        });
    }
}

// Initialize store and products
const store = new Store();
store.addProduct({ name: "ikigai", price: 150 });
store.addProduct({ name: "Atomic habits", price: 120 });
store.addProduct({ name: "Pride and Prejudice", price: 100 });
store.addProduct({ name: "To kill a Mockingbird", price: 150 });

store.displayProducts();
store.displayWishlist();
