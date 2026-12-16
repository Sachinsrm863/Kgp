
// Header Load
fetch("/header.html")
    .then(response => response.text())
    .then(data => {

        document.getElementById("header").innerHTML = data;

        // Menu Button
        const menuBtn = document.getElementById("menuBtn");
        const navbar = document.getElementById("navbar");

        menuBtn.addEventListener("click", function () {

            navbar.classList.toggle("active");

            if (navbar.classList.contains("active")) {
                menuBtn.innerHTML = "✕";
            } else {
                menuBtn.innerHTML = "☰";
            }
        });

        // Menu link click hone par menu band
        const navLinks = document.querySelectorAll("#navbar a");

        navLinks.forEach(link => {
            link.addEventListener("click", function () {
                navbar.classList.remove("active");
                menuBtn.innerHTML = "☰";
            });
        });

    })
    .catch(error => console.log("Header Error:", error));


// Footer Load
fetch("/footer.html")
    .then(response => response.text())
    .then(data => {
        document.getElementById("footer").innerHTML = data;
    })
    .catch(error => console.log("Footer Error:", error));
