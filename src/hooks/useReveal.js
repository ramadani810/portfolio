import { useEffect } from "react";

function useReveal() {
    useEffect(() => {
        const elements = document.querySelectorAll(
            ".reveal, .reveal-left, .reveal-right, .reveal-scale"
        );

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("is-visible");
                        observer.unobserve(entry.target);
                    }
                });
            },
            {
                threshold: 0.12,
                rootMargin: "0px 0px -40px 0px",
            }
        );

        elements.forEach((element) => observer.observe(element));

        return () => observer.disconnect();
    }, []);
}

export default useReveal;
