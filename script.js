function openTab(event, tabId) {
    // 1. Hide all content
    const contents = document.querySelectorAll('.tab-content');
    contents.forEach(content => content.classList.remove('active'));

    // 2. Deactivate all buttons
    const buttons = document.querySelectorAll('.tab-btn');
    buttons.forEach(btn => btn.classList.remove('active'));

    // 3. Show current tab and activate button
    document.getElementById(tabId).classList.add('active');
    event.currentTarget.classList.add('active');

    // 4. Move the indicator
    const indicator = document.querySelector('.tab-indicator');
    const index = Array.from(buttons).indexOf(event.currentTarget);
    indicator.style.transform = `translateX(${index * 100}%)`;
}