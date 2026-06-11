const userCart = [
    { name: "Laptop Sleeve", price: 1200, quantity: 1 },
    { name: "Wireless Mouse", price: 800, quantity: 2 },
    { name: "Mechanical Keyboard", price: 4500, quantity: 1 },
    { name: "HDMI Cable", price: 350, quantity: 3 }
];

const couponApplied = "SAVE500";

function calculateSubtotal(cart){
    let sum=0;
     for (let item of cart){
        let itemTotal=item.price * item.quantity;
        sum = sum + itemTotal;
     }
     return sum;
}

function applyDiscounts(subtotal, coupon){
    let discount = 0;
    if (coupon === "SAVE500" && subtotal > 3000){
       discount = 500;
    
    }else if (subtotal > 5000){
        discount = 700;
    }
    return discount;
}

function generateInvoice(cart, coupon){
    const subtotal = calculateSubtotal(cart);
    const discount = applyDiscounts(subtotal, coupon);
    const total = subtotal - discount;

  console.log(`
   ======= FINAL INVOICE =======
    Subtotal:           ₹${subtotal}
    Discount:          -₹${discount}
    -----------------------------
    Total Amount Due:   ₹${total}`);
}

generateInvoice(userCart, couponApplied);