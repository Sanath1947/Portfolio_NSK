export const smoothScroll = (targetId) => {
    const element = document.getElementById(targetId);
    if (element) {
        const headerOffset = 70; // Height of fixed navbar
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
        });
    }
};
