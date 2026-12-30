document.addEventListener("DOMContentLoaded", function () {
    const section = document.querySelector(".faq-section");
    if (!section) return;
    const items = Array.from(section.querySelectorAll(".faq-item"));
    const buttons = items.map(item => item.querySelector(".faq-question"));

    function setOpen(item, open) {
        item.classList.toggle("active", open);
        item.querySelector(".faq-question").setAttribute("aria-expanded", String(open));
    }

    items.forEach(function (item, i) {
        const button = buttons[i];
        const answer = item.querySelector(".faq-answer");
        const icon = item.querySelector(".faq-icon");

        // wrapper needed for the height animation
        const inner = document.createElement("div");
        inner.className = "faq-answer-inner";
        inner.append(...answer.childNodes);
        answer.append(inner);

        answer.id = "faq-answer-" + i;
        button.type = "button";
        button.setAttribute("aria-controls", answer.id);
        icon.textContent = "";
        icon.setAttribute("aria-hidden", "true");
        setOpen(item, i === 0);

        button.addEventListener("click", function () {
            const wasOpen = item.classList.contains("active");
            items.forEach(other => setOpen(other, false));
            setOpen(item, !wasOpen);
        });

        button.addEventListener("keydown", function (e) {
            const step = { ArrowDown: 1, ArrowUp: -1 }[e.key];
            if (!step) return;
            e.preventDefault();
            buttons[(i + step + buttons.length) % buttons.length].focus();
        });
    });

    // Cards appear one after another when the section scrolls into view
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (calm || !("IntersectionObserver" in window)) return;

    section.classList.add("faq-reveal");
    const observer = new IntersectionObserver(function (entries) {
        if (!entries.some(e => e.isIntersecting)) return;
        observer.disconnect();
        items.forEach((item, i) => item.style.transitionDelay = i * 90 + "ms");
        section.classList.remove("faq-reveal");
        // remove the delay so hover and clicks respond instantly
        setTimeout(() => items.forEach(item => item.style.transitionDelay = ""), 1100);
    }, { threshold: 0.1 });
    observer.observe(section);
});