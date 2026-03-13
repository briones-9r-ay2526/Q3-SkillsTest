function getTotal() {
    const ADMIN_FEE = 50.00;
    const TICKET_PRICE = 250.00;
    let quantity = Number(document.getElementById("qty").value);  
    let subTotal = Number(TICKET_PRICE * quantity);
    let Total = Number(subTotal + ADMIN_FEE);

    document.getElementById("subtotal").value = subTotal.toFixed(2);
    document.getElementById("total").value = Total.toFixed(2);
}
