async function loadComponent(elementId, componentPath) {
    try {
        const response = await fetch(componentPath);

        if (!response.ok) {
            throw new Error(`Failed to load ${componentPath}`);
        }

        const html = await response.text();
        document.getElementById(elementId).innerHTML = html;

        if (elementId === "navbar-component" && typeof window.initNavigation === "function") {
            window.initNavigation();
        }

    } catch (error) {
        console.error(error);
    }
}


document.addEventListener("DOMContentLoaded", () => {

    // Load Navbar
    const navbar = document.getElementById("navbar-component");
    if (navbar) {
        loadComponent("navbar-component", "components/navbar.html");
    }

    // Load Footer
    const footer = document.getElementById("footer-component");
    if (footer) {
        loadComponent("footer-component", "components/footer.html");
    }

});