const messageNumber = import.meta.url.endsWith("?scoped") ? 3 : 2;
document.addEventListener("DOMContentLoaded", () => {
    println(`(${messageNumber}) hello, correctly sorted friends!`);
});
