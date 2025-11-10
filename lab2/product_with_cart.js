class EcommerceStore {
    constructor() {
        this.products = [];
        this.carts = [];
    }

    addProduct() {
        let product1 = {
            id: Math.floor(Math.random() * 100000),
            name: "ikigai",
            price: 150,
            stock: 15,
            
        };
        let product2 = {
            id: Math.floor(Math.random() * 100000),
            name: "Atomic habits",
            price: 120,
            stock: 40,
           
        };
        this.products.push(product1, product2);
        console.log("products:", this.products);
        this.updateUI();
    }

    updateUI() {
        let productsUIEle = document.getElementById("products");
        productsUIEle.innerHTML = this.products.map((product, index) => {
            return `<li key="${product.id}">
                        <h3>${product.name}</h3>
                        <b>${product.price} </b><br>
                        <i>Stock: ${product.stock}</i><br>
                        <input type="number" placeholder="Enter Quantity" id="quantity-${product.id}">
                        <button onclick="store.addToCart('${product.id}')">Add To Cart</button>
                    </li>`;
        }).join(" ");
    }

    addToCart(productId) {
        let matchedProduct = this.products.find(
            (p) => {
                return p.id == productId
            }
        )
        //finding quantity input element
        let quantityInputEle = document.getElementById("quantity-" + matchedProduct.id)
        //validation of empty quantity
        if (quantityInputEle.value === "") {
            alert("please enter quantity")
            return;
        }
        //converting string quantity to integer
        let quantity = parseInt(quantityInputEle.value)
        //checking availability of stock
        if (quantity > matchedProduct.stock) {
            alert("Stock is not available")
            return;
        }
        //finding existing product cart
        let matchingCart = this.carts.find(
            (cart) => cart.productName == matchedProduct.name
        )
        if (matchingCart) {
            let totalQuantity = matchingCart.quantity + quantity
            if (totalQuantity > matchedProduct.stock) {
                alert("not enough stock")
                return;
            }
            matchingCart.quantity = totalQuantity
            let newUpdatedCarts = this.carts.map(
                (cart, index) => {
                    if (cart.id == matchingCart.id) {
                        return matchingCart
                    }
                    return cart
                }
            )
            this.carts = newUpdatedCarts
            console.log("cart updated:", this.carts)
            this.displayCart()
            return;
        }
        let cartDetails = {
            id: Math.floor(Math.random() * 100000),
            productId: matchedProduct.id,
            quantity: quantity,
            productName: matchedProduct.name,
            price: matchedProduct.price,
            unit: matchedProduct.unit
        }
        this.carts.push(cartDetails)
        console.log("cart added :", this.carts)
        this.displayCart()
    }

    displayCart() {
        let cartULEle = document.getElementById("carts");
        cartULEle.innerHTML = this.carts.map(
            (cart, index) => {
                return `<div key="${cart.id}" style="background-color: teal; color:white; padding: 20px; border-radius:10px; width: 250px">
                    <h3>${cart.productName}</h3>
                    <b>${cart.price}</b>
                    <i> Quantity : ${cart.quantity}</i>
                    <p>Total Price:${cart.price * cart.quantity}</p>
                </div>`
            }
        ).join("")
        let grandTotalELe = document.getElementById("grand-total")
        grandTotalELe.innerHTML = "Grand Total :" + this.getGrantTotalFromCarts()
    }


    getGrantTotalFromCarts() {
        let grandTotal = 0
        this.carts.forEach(
            (cart) => {
                grandTotal += cart.price * cart.quantity
            }
        )
        return grandTotal
    }

    checkoutAndPayWithEsewa() {
        const secretKey = '8gBm/:&EnhH.1/q';
        const totalFromCarts = this.getGrantTotalFromCarts();

        // preparing transaction uuid
        const time = new Date();
        const transactionUUID = "E-" + time.getFullYear() + time.getDate() + time.getHours() + time.getMinutes() + time.getSeconds() + time.getMilliseconds();

        // preparing amount details
        const taxAmount = 0;
        const serviceCharge = 0;
        const deliveryCharge = 0;
        const totalAmountWithCharge = totalFromCarts + taxAmount + serviceCharge + deliveryCharge;

        // preparing signature
        const signedFields = "total_amount,transaction_uuid,product_code";
        const productCode = "EPAYTEST";

        const signatureString = `total_amount=${totalAmountWithCharge},transaction_uuid=${transactionUUID},product_code=${productCode}`;
        const hash = CryptoJS.HmacSHA256(signatureString, secretKey);
        const signature = CryptoJS.enc.Base64.stringify(hash);


        const successUrl = "http://127.0.0.1:5500/success.html";
        const failureUrl = "http://127.0.0.1:5500/failure.html";


        // creating form
        const form = document.createElement("form");
        form.action = "https://rc-epay.esewa.com.np/api/epay/main/v2/form";
        form.method = "POST";

        const paymentData = {
            amount: totalFromCarts,
            tax_amount: taxAmount,
            total_amount: totalAmountWithCharge,
            transaction_uuid: transactionUUID,
            product_code: productCode,
            product_service_charge: serviceCharge,
            product_delivery_charge: deliveryCharge,
            success_url: successUrl,
            failure_url: failureUrl,
            signature: signature,
            signed_field_names: signedFields
        };

        Object.entries(paymentData).forEach(([key, value]) => {
            const input = document.createElement("input");
            input.type = "text";
            input.hidden = true;
            input.name = key;
            input.value = value;
            form.appendChild(input);
        });

        document.body.appendChild(form);
        form.submit();
    }

}

const store = new EcommerceStore();
store.addProduct();