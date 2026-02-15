// role-guard.js
// Handles role-based navigation access from index.html navbar

document.addEventListener("DOMContentLoaded", () => {
    const storedRole = localStorage.getItem("userRole"); 
    // expected values: "student" | "farmer" | "jobseeker"

    const roleLinks = {
        student: document.querySelector('a[href="student-dashboard.html"]'),
        farmer: document.querySelector('a[href="farmer-dashboard.html"]'),
        jobseeker: document.querySelector('a[href="jobseeker-dashboard.html"]')
    };

    Object.entries(roleLinks).forEach(([role, link]) => {
        if (!link) return;

        link.addEventListener("click", (e) => {
            e.preventDefault();

            // If user is not logged in
            if (!storedRole) {
                window.location.href = "register.html";
                return;
            }

            // If user clicks their OWN role → allow dashboard
            if (storedRole.toLowerCase() === role) {
                window.location.href = link.getAttribute("href");
            } 
            // If user clicks OTHER role → force register page
            else {
                window.location.href = "register.html";
            }
        });
    });
});
