// TABS IN CORE FEATURES

document.querySelectorAll('.tab').forEach(tab => {
    tab.addEventListener('click', () => {
        document.querySelectorAll('.tab').forEach(t => t.classList.remove('tab--active'));
        tab.classList.add('tab--active');

        const selected = tab.getAttribute('data-tab');

        document.querySelectorAll('.tab-panel').forEach(panel => {
            panel.classList.remove('tab-panel--active');
        });

        document.querySelector(`.tab-panel[data-panel="${selected}"]`).classList.add('tab-panel--active');
    });
});