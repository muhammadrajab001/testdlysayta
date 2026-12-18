
document.addEventListener("DOMContentLoaded", function () {

    const faqItems = document.querySelectorAll(".faq-item");

    function closeItem(item) {
        const answer = item.querySelector(".faq-answer");
        const icon = item.querySelector(".faq-icon");
        const button = item.querySelector(".faq-question");

        item.classList.remove("active");

        answer.style.maxHeight = "0px";
        icon.textContent = "+";

        button.setAttribute("aria-expanded", "false");
    }

    function openItem(item) {
        const answer = item.querySelector(".faq-answer");
        const icon = item.querySelector(".faq-icon");
        const button = item.querySelector(".faq-question");

        item.classList.add("active");

        icon.textContent = "−";
        button.setAttribute("aria-expanded", "true");

        answer.style.maxHeight = answer.scrollHeight + 20 + "px";
    }

    faqItems.forEach(function (item) {

        const button = item.querySelector(".faq-question");

        button.addEventListener("click", function () {

            const alreadyOpen = item.classList.contains("active");

            faqItems.forEach(closeItem);

            if (!alreadyOpen) {
                openItem(item);
            }

        });

    });

    // First question open initially
    const firstItem = document.querySelector(".faq-item");

    if (firstItem) {
        openItem(firstItem);
    }

    // Recalculate opened answers on window resize
    window.addEventListener("resize", function () {

        faqItems.forEach(function (item) {

            if (item.classList.contains("active")) {

                const answer = item.querySelector(".faq-answer");

                answer.style.maxHeight =
                    answer.scrollHeight + 20 + "px";

            }

        });

    });

});
