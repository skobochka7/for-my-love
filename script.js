
const compliments = [
    "Ты у меня самая хорошенькая и самая миленькая девочка на свете",
    "Твои глаза - это неописуемое чудо, я тону, очарованынй их красотой",
    "Твои волосы, самые шикарные, хочется укутаться в них и никогда не отпускать",
    "Твои черта лица, это произведение искусства, я без ума от твоего аккуратненького носика и сладеньких губ",
    "Твоя фигура словно статуя в музее возведенная самыми лучшими мастерами, которую невозможно будет повторить",
    "Твой голос это ангельское пение, мурчание котят и ничего в этом мире нет такого, что бы звучало настолько сказочно",
    "Твоя любовь и твоя забота, это самое теплое что есть в этой жизни, не передать то счастье, которое они приносят"
];

const complimentButton = document.getElementById("complimentButton");
const complimentText = document.getElementById("compliment");
let lastCompliment = -1;

complimentButton.addEventListener("click", function() {
    let next = Math.floor(Math.random() * compliments.length);

    while (next === lastCompliment) {
        next = Math.floor(Math.random() * compliments.length);
    }

    lastCompliment = next;
    complimentText.textContent = compliments[next];
});

document.querySelectorAll(".photo-card img").forEach(function(photo) {
    function checkPhoto() {
        if (photo.complete && photo.naturalWidth > 0) {
            photo.parentElement.classList.add("has-image");
        } else {
            photo.parentElement.classList.remove("has-image");
        }
    }

    photo.addEventListener("load", checkPhoto);
    photo.addEventListener("error", checkPhoto);
    checkPhoto();
});
