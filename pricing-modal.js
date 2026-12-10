document.addEventListener("DOMContentLoaded", () => {
    const overlay = document.createElement("div");
    overlay.className = "pricing-modal-backdrop";
    overlay.setAttribute("aria-hidden", "true");

    overlay.innerHTML = `
        <div class="pricing-modal" role="dialog" aria-modal="true" aria-labelledby="pricing-modal-title">
            <button class="pricing-modal-close" type="button" aria-label="Close">&times;</button>
            <span class="pricing-modal-eyebrow">SK WEBWORKS · PACKAGE DETAILS</span>
            <h2 id="pricing-modal-title">Website Package</h2>
            <div class="pricing-modal-content"></div>
            <p class="pricing-modal-footer">Thoughtfully designed. Built around your business.</p>
        </div>
    `;

    document.body.appendChild(overlay);

    const modal = overlay.querySelector(".pricing-modal");
    const title = overlay.querySelector("#pricing-modal-title");
    const content = overlay.querySelector(".pricing-modal-content");
    const closeButton = overlay.querySelector(".pricing-modal-close");

    let lastTrigger = null;

    function closeModal() {
        overlay.classList.remove("is-open");
        document.body.classList.remove("pricing-modal-open");
        overlay.setAttribute("aria-hidden", "true");

        if (lastTrigger) lastTrigger.focus();
    }

    document.querySelectorAll(".pricing-details").forEach(details => {
        const summary = details.querySelector("summary");

        summary.addEventListener("click", event => {
            event.preventDefault();

            const card = details.closest(".pricing-card");
            const heading = card?.querySelector("h3");
            const features = details.querySelector("ul");

            if (!heading || !features) return;

            lastTrigger = summary;
            title.textContent = heading.textContent.trim();
            content.replaceChildren(features.cloneNode(true));

            overlay.setAttribute("aria-hidden", "false");
            document.body.classList.add("pricing-modal-open");

            requestAnimationFrame(() => {
                overlay.classList.add("is-open");
                closeButton.focus();
            });
        });
    });

    closeButton.addEventListener("click", closeModal);

    overlay.addEventListener("click", event => {
        if (event.target === overlay) closeModal();
    });

    document.addEventListener("keydown", event => {
        if (event.key === "Escape" && overlay.classList.contains("is-open")) {
            closeModal();
        }
    });
});