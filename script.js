// 1. Like Button Logic
var likesbtn = document.getElementsByClassName("like");
// FIX: Changed <= to <
for (let i = 0; i < likesbtn.length; i++) {
    let onelike = likesbtn[i];
    onelike.addEventListener("click", function() {
        // Optimization: Use a toggle or check the color clearly
        if (onelike.firstElementChild.style.color === "red") {
            onelike.firstElementChild.style.color = "black";
        } else {
            onelike.firstElementChild.style.color = "red";
        }
    });
}

// 2. Minus Button Logic
var minuslist = document.getElementsByClassName("minus-btn");
for (let i = 0; i < minuslist.length; i++) {
    let minus = minuslist[i];
    minus.addEventListener("click", function() {
        // Ensure we are working with numbers
        let currentValue = parseInt(minus.nextElementSibling.value);
        if (currentValue > 1) {
            minus.nextElementSibling.value = currentValue - 1;
        }
    });
}

// 3. Plus Button Logic
var pluslist = document.getElementsByClassName("plus-btn");
for (let i = 0; i < pluslist.length; i++) {
    let plus = pluslist[i];
    plus.addEventListener("click", function() {
        let currentValue = parseInt(plus.previousElementSibling.value);
        plus.previousElementSibling.value = currentValue + 1;
    });
}

// 4. Delete Button Logic
var deletelist = document.getElementsByClassName("delete");
for (let i = 0; i < deletelist.length; i++) {
    let onedelete = deletelist[i];
    onedelete.addEventListener("click", function() {
        onedelete.parentElement.remove();
    });
}