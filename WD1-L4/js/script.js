document.querySelectorAll(".add").forEach(button => {
    button.addEventListener("click", function() {
        const product = this.closest(".desc");
        const name = product.querySelector("h3").innerText;
        const price = product.querySelector("p:nth-of-type(2)").innerText;

        alert(name + " (" + price + ") has been added to cart!");
    });
});

document.querySelectorAll(".remove").forEach(button => {
    button.addEventListener("click", function() {
        const product = this.closest(".desc");
        const name = product.querySelector("h3").innerText;

        alert(name + " has been removed from cart!");
    });
});