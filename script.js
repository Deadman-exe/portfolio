document.addEventListener('DOMContentLoaded', () => {
    const sections = Array.from(document.querySelectorAll('.upper, .mid-1, .projects'));
    if (!sections.length) return;

    let currentIndex = 0;
    let isScrolling = false;
    const lockDuration = 900; // ms - adjust if you want faster/slower

    // Helper to scroll to index
    function goTo(index) {
        index = Math.max(0, Math.min(sections.length - 1, index));
        currentIndex = index;
        isScrolling = true;
        sections[currentIndex].scrollIntoView({ behavior: 'smooth' });
        setTimeout(() => { isScrolling = false; }, lockDuration);
    }

    // Wheel listener
    window.addEventListener('wheel', (e) => {
        if (isScrolling) return;
        if (e.deltaY > 0) {
            if (currentIndex < sections.length - 1) goTo(currentIndex + 1);
        } else if (e.deltaY < 0) {
            if (currentIndex > 0) goTo(currentIndex - 1);
        }
    }, { passive: true });

    // Keyboard support: Arrow keys, PageUp/PageDown, Home/End
    window.addEventListener('keydown', (e) => {
        if (isScrolling) return;

        if (e.code === 'ArrowDown' || e.code === 'PageDown') {
            if (currentIndex < sections.length - 1) goTo(currentIndex + 1);
        } else if (e.code === 'ArrowUp' || e.code === 'PageUp') {
            if (currentIndex > 0) goTo(currentIndex - 1);
        } else if (e.code === 'Home') {
            goTo(0);
        } else if (e.code === 'End') {
            goTo(sections.length - 1);
        }
    });

    // Optional: detect initial section (in case user opened at middle)
    const visibleIndex = sections.findIndex(sec => {
        const rect = sec.getBoundingClientRect();
        return rect.top >= -1 && rect.top <= 1; // roughly at top
    });
    if (visibleIndex >= 0) currentIndex = visibleIndex;
});
