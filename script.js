
/* =========================================
   DEAREST TENTEN
   MAIN JAVASCRIPT FILE
========================================= */


/* =========================================
   1. WELCOME POPUP
========================================= */

/* JavaScript Window Location:
   Identifies the current webpage.

   JavaScript If Statement:
   Displays the welcome message only
   on the Home page.

   JavaScript Alert:
   Displays a popup message. */

if (
    window.location.pathname.endsWith("index.html") ||
    window.location.pathname.endsWith("/")
) {

    alert(
        "Hello! Welcome to Dearest Tenten. Thank you for visiting this little space dedicated to someone special!"
    );

}


/* =========================================
   2. HAMBURGER MENU
========================================= */

/* JavaScript Function:
   A reusable block of coding.

   getElementById():
   Selects an HTML element using its ID.

   classList.add():
   Adds a CSS class to an HTML element.

   classList.remove():
   Removes a CSS class from an HTML element. */


/* Opens the sidebar menu */

function openMenu() {

    let sideMenu = document.getElementById("sideMenu");

    let menuOverlay = document.getElementById("menuOverlay");

    let menuBtn = document.getElementById("menuBtn");


    /* Checks whether the menu exists */

    if (sideMenu && menuOverlay && menuBtn) {

        /* Displays the sidebar */

        sideMenu.classList.add("active");


        /* Displays the dark background overlay */

        menuOverlay.classList.add("active");


        /* Prevents background scrolling */

        document.body.style.overflow = "hidden";


        /* JavaScript setAttribute():
           Changes an HTML attribute.

           ARIA attributes improve accessibility. */

        menuBtn.setAttribute("aria-expanded", "true");

        sideMenu.setAttribute("aria-hidden", "false");


        /* Moves keyboard focus to the close button */

        let closeButton = sideMenu.querySelector(".menu-close");

        if (closeButton) {

            closeButton.focus();

        }

    }

}


/* Closes the sidebar menu */

function closeMenu() {

    let sideMenu = document.getElementById("sideMenu");

    let menuOverlay = document.getElementById("menuOverlay");

    let menuBtn = document.getElementById("menuBtn");


    if (sideMenu && menuOverlay && menuBtn) {

        /* Removes the active class */

        sideMenu.classList.remove("active");

        menuOverlay.classList.remove("active");


        /* Allows background scrolling again */

        document.body.style.overflow = "";


        /* Updates accessibility attributes */

        menuBtn.setAttribute("aria-expanded", "false");


        /* Returns keyboard focus to the hamburger button */

        menuBtn.focus();

        sideMenu.setAttribute("aria-hidden", "true");

    }

}


/* =========================================
   3. LIVE DATE AND TIME
========================================= */

/* JavaScript Date Object:
   Gets the current date and time. */

function updateClock() {

    let clock = document.getElementById("clock");

    let now = new Date();


    /* JavaScript If Statement:
       Checks whether the clock exists */

    if (clock) {

        /* innerHTML:
           Changes the content of an HTML element.

           toLocaleString():
           Formats the date and time. */

        clock.innerHTML = now.toLocaleString("en-MY", {

            day: "2-digit",

            month: "short",

            year: "numeric",

            hour: "2-digit",

            minute: "2-digit",

            second: "2-digit"

        });

    }

}


/* Calls the function immediately */

updateClock();


/* JavaScript setInterval():
   Repeats the function every 1000 milliseconds.

   1000 milliseconds = 1 second. */

setInterval(updateClock, 1000);


/* =========================================
   4. AUTOMATIC PHOTO SLIDESHOW
========================================= */

/* JavaScript Variables:
   Stores the current slide number and timer. */

let slideIndex = 1;

let slideTimer;


/* =========================================
   DISPLAY SELECTED SLIDE
========================================= */

function showSlides(n) {

    /* getElementsByClassName():
       Selects elements with the same class name. */

    let slides = document.getElementsByClassName("mySlides");

    let dots = document.getElementsByClassName("dot");

    let counter = document.getElementById("slideCounter");


    /* Checks whether the slideshow exists */

    if (slides.length === 0) {

        return;

    }


    /* Returns to the first photograph
       after reaching the last photograph. */

    if (n > slides.length) {

        slideIndex = 1;

    } else if (n < 1) {

        /* Returns to the last photograph
           when moving backwards from the first. */

        slideIndex = slides.length;

    } else {

        slideIndex = n;

    }


    /* JavaScript For Loop:
       Hides all slideshow photographs. */

    for (let i = 0; i < slides.length; i++) {

        slides[i].style.display = "none";

    }


    /* Removes the active class from all dots */

    for (let i = 0; i < dots.length; i++) {

        dots[i].classList.remove("active");

    }


    /* Displays the selected photograph */

    slides[slideIndex - 1].style.display = "block";


    /* Adds the active class to the selected dot */

    if (dots[slideIndex - 1]) {

        dots[slideIndex - 1].classList.add("active");

    }


    /* =====================================
       SLIDESHOW PHOTO COUNTER
    ====================================== */

    /* JavaScript String padStart():
       Adds a zero before a single-digit number.

       Example: 1 becomes 01. */

    if (counter) {

        counter.innerHTML =

            String(slideIndex).padStart(2, "0")

            + " / " +

            String(slides.length).padStart(2, "0");

    }

}


/* =========================================
   PREVIOUS AND NEXT SLIDE
========================================= */

/* Called when the slideshow arrow is clicked */

function plusSlides(n) {

    slideIndex = slideIndex + n;

    showSlides(slideIndex);

    restartSlideshow();

}


/* =========================================
   SLIDESHOW DOTS
========================================= */

/* Called when a slideshow dot is clicked */

function currentSlide(n) {

    slideIndex = n;

    showSlides(slideIndex);

    restartSlideshow();

}


/* =========================================
   AUTOMATIC SLIDESHOW TIMER
========================================= */

function restartSlideshow() {

    /* clearInterval():
       Stops the previous slideshow timer. */

    clearInterval(slideTimer);


    /* setInterval():
       Automatically changes the photograph
       every 4000 milliseconds (4 seconds). */

    slideTimer = setInterval(function () {

        slideIndex++;

        showSlides(slideIndex);

    }, 4000);

}


/* Starts the slideshow only on the Home page */

if (document.getElementsByClassName("mySlides").length > 0) {

    showSlides(slideIndex);

    restartSlideshow();

}


/* =========================================
   5. PERSONAL LETTER POPUP
========================================= */

/* JavaScript DOM:
   Changes the visibility of an HTML element.

   style.display = "flex":
   Displays the popup.

   style.display = "none":
   Hides the popup. */


/* Opens the personal letter */

function openNote() {

    let popup = document.getElementById("notePopup");

    if (popup) {

        popup.style.display = "flex";


        /* Prevents background scrolling */

        document.body.style.overflow = "hidden";


        let closeButton = popup.querySelector(".close-button");

        if (closeButton) {

            closeButton.focus();

        }

    }

}


/* Closes the personal letter */

function closeNote() {

    let popup = document.getElementById("notePopup");

    if (popup) {

        popup.style.display = "none";


        /* Allows background scrolling again */

        document.body.style.overflow = "";


        let letterButton = document.querySelector(
            ".letter-text .main-button"
        );

        if (letterButton) {

            letterButton.focus();

        }

    }

}


/* =========================================
   6. ACHIEVEMENT PHOTO POPUP
========================================= */

let achievementTrigger;


/* Opens an enlarged achievement photograph */

function openAchievement(imageSource) {

    let modal = document.getElementById("achievementModal");

    let image = document.getElementById("achievementLargeImage");

    if (modal && image) {

        achievementTrigger = document.activeElement;


        /* JavaScript src property:
           Changes the image filename. */

        image.src = imageSource;


        /* Displays the popup */

        modal.style.display = "flex";

        document.body.style.overflow = "hidden";


        let closeButton = modal.querySelector(".achievement-close");

        if (closeButton) {

            closeButton.focus();

        }

    }

}


/* Closes the achievement photograph */

function closeAchievement() {

    let modal = document.getElementById("achievementModal");

    if (modal) {

        modal.style.display = "none";

        document.body.style.overflow = "";


        /* Returns keyboard focus to the selected photo */

        if (achievementTrigger) {

            achievementTrigger.focus();

        }

    }

}


/* =========================================
   7. INTERACTIVE INVOLVEMENT YEAR TABS
========================================= */

/* JavaScript Parameters:

   yearId: The ID of the selected year content.

   button: The button selected by the user. */

function openInvolvement(yearId, button) {

    let contents = document.getElementsByClassName(
        "involvement-content"
    );

    let buttons = document.getElementsByClassName(
        "involvement-tab"
    );


    /* JavaScript For Loop:
       Removes the active class from all content. */

    for (let i = 0; i < contents.length; i++) {

        contents[i].classList.remove("active");

    }


    /* Removes the active class from all buttons */

    for (let i = 0; i < buttons.length; i++) {

        buttons[i].classList.remove("active");

    }


    /* Displays the selected year content */

    let selectedYear = document.getElementById(yearId);

    if (selectedYear) {

        selectedYear.classList.add("active");

    }


    /* Highlights the selected year button */

    button.classList.add("active");

}


/* =========================================
   8. LITTLE MOMENTS MESSAGE POPUP
========================================= */

/* JavaScript Alert:
   Displays a message when the user
   clicks the Click Me button. */

function showMessage() {

    alert(
        "Every picture holds a memory, and every memory tells a beautiful story! ♡"
    );

}


/* =========================================
   9. PHOTOGRAPH AND VIDEO TABS
========================================= */

function openTab(tabName, button) {

    let contents = document.getElementsByClassName("tab-content");

    let buttons = document.getElementsByClassName("tab-btn");


    /* JavaScript querySelectorAll():
       Selects all matching HTML elements. */

    let videos = document.querySelectorAll(".video-card video");


    /* JavaScript pause():
       Pauses videos when switching tabs. */

    for (let i = 0; i < videos.length; i++) {

        videos[i].pause();

    }


    /* Removes the active class from all tab content */

    for (let i = 0; i < contents.length; i++) {

        contents[i].classList.remove("active");

    }


    /* Removes the active class from all tab buttons */

    for (let i = 0; i < buttons.length; i++) {

        buttons[i].classList.remove("active");

    }


    /* Displays the selected tab content */

    let selectedTab = document.getElementById(tabName);

    if (selectedTab) {

        selectedTab.classList.add("active");

    }


    /* Highlights the selected tab button */

    button.classList.add("active");

}


/* =========================================
   10. PHOTOGRAPH GALLERY ARRAY
========================================= */

/* JavaScript Array:
   Stores multiple values in one variable.

   This array stores all 18 photograph filenames. */

let galleryPhotos = [

    "tenten10.jpg",

    "tenten11.jpg",

    "tenten12.jpg",

    "tenten13.jpg",

    "tenten14.jpg",

    "tenten15.jpg",

    "tenten16.jpg",

    "tenten17.jpg",

    "tenten18.jpg",

    "tenten19.jpg",

    "tenten20.jpg",

    "tenten21.jpg",

    "tenten22.jpg",

    "tenten23.jpg",

    "tenten24.jpg",

    "tenten25.jpg",

    "tenten26.jpg",

    "tenten27.jpg"

];


/* =========================================
   11. PHOTOGRAPH PAGINATION
========================================= */

/* JavaScript Variables:
   Stores the current page and number
   of photographs displayed per page. */

let currentPage = 1;

let photosPerPage = 6;


/* JavaScript Math.ceil():
   Rounds a number upwards.

   Calculates the total number of pages. */

let totalPages = Math.ceil(

    galleryPhotos.length / photosPerPage

);


/* =========================================
   DISPLAY PHOTOGRAPHS
========================================= */

function displayPhotos() {

    let photoGrid = document.getElementById("photoGrid");


    /* Checks whether the gallery exists */

    if (!photoGrid) {

        return;

    }


    /* Clears the previous photographs */

    photoGrid.innerHTML = "";


    /* Calculates the starting and ending positions */

    let start = (currentPage - 1) * photosPerPage;

    let end = Math.min(

        start + photosPerPage,

        galleryPhotos.length

    );


    /* JavaScript For Loop:
       Creates six photograph cards per page. */

    for (let i = start; i < end; i++) {


        /* JavaScript createElement():
           Creates a new HTML element. */

        let card = document.createElement("button");

        let image = document.createElement("img");


        /* Assigns a CSS class to the card */

        card.className = "photo-card";

        card.type = "button";


        /* Sets the photograph filename */

        image.src = galleryPhotos[i];


        /* Alternative text */

        image.alt = "Felexcia's memory " + (i + 1);


        /* Lazy Loading:
           Loads images when needed. */

        image.loading = "lazy";


        /* JavaScript onclick Event:
           Opens the selected photograph when clicked. */

        card.onclick = function () {

            openImage(galleryPhotos[i]);

        };


        /* JavaScript appendChild():
           Adds one HTML element inside another. */

        card.appendChild(image);

        photoGrid.appendChild(card);

    }


    /* Updates the pagination buttons */

    updatePagination();

}


/* =========================================
   UPDATE PAGINATION BUTTONS
========================================= */

function updatePagination() {

    let buttons = document.getElementsByClassName("page-btn");

    let prevBtn = document.getElementById("prevBtn");

    let nextBtn = document.getElementById("nextBtn");

    let pageInfo = document.getElementById("pageInfo");


    /* Removes the active class from all page buttons */

    for (let i = 0; i < buttons.length; i++) {

        buttons[i].classList.remove("active");


        /* JavaScript Number():
           Converts text into a number. */

        if (Number(buttons[i].textContent.trim()) === currentPage) {

            buttons[i].classList.add("active");

        }

    }


    /* Disables Previous on the first page */

    if (prevBtn) {

        prevBtn.disabled = currentPage === 1;

    }


    /* Disables Next on the last page */

    if (nextBtn) {

        nextBtn.disabled = currentPage === totalPages;

    }


    /* Displays current page information */

    if (pageInfo) {

        pageInfo.innerHTML =

            "Page " + currentPage + " of " + totalPages;

    }

}


/* =========================================
   PREVIOUS AND NEXT PAGE
========================================= */

function changePage(n) {

    let newPage = currentPage + n;


    /* JavaScript Logical AND Operator (&&):
       Checks whether both conditions are true. */

    if (newPage >= 1 && newPage <= totalPages) {

        currentPage = newPage;

        displayPhotos();

    }

}


/* =========================================
   SELECT PAGE NUMBER
========================================= */

function goToPage(pageNumber) {

    if (pageNumber >= 1 && pageNumber <= totalPages) {

        currentPage = pageNumber;

        displayPhotos();

    }

}


/* =========================================
   12. GALLERY PHOTOGRAPH POPUP
========================================= */

let galleryTrigger;


/* Opens an enlarged photograph */

function openImage(imageSource) {

    let modal = document.getElementById("imageModal");

    let largeImage = document.getElementById("largeImage");

    if (modal && largeImage) {

        galleryTrigger = document.activeElement;


        /* Changes the image source */

        largeImage.src = imageSource;


        /* Displays the enlarged photograph */

        modal.style.display = "flex";


        /* Prevents background scrolling */

        document.body.style.overflow = "hidden";


        let closeButton = modal.querySelector(".gallery-close");

        if (closeButton) {

            closeButton.focus();

        }

    }

}


/* Closes the enlarged photograph */

function closeImage() {

    let modal = document.getElementById("imageModal");

    if (modal) {

        modal.style.display = "none";

        document.body.style.overflow = "";


        /* Returns keyboard focus to the selected photo */

        if (galleryTrigger) {

            galleryTrigger.focus();

        }

    }

}


/* =========================================
   13. CLOSE POPUPS BY CLICKING OUTSIDE
========================================= */

/* JavaScript addEventListener():
   Listens for a particular user action.

   event.target:
   Identifies the element clicked by the user. */

window.addEventListener("click", function (event) {

    let notePopup = document.getElementById("notePopup");

    let imageModal = document.getElementById("imageModal");

    let achievementModal = document.getElementById(
        "achievementModal"
    );


    /* Closes the letter popup */

    if (notePopup && event.target === notePopup) {

        closeNote();

    }


    /* Closes the gallery photograph popup */

    if (imageModal && event.target === imageModal) {

        closeImage();

    }


    /* Closes the achievement photograph popup */

    if (achievementModal && event.target === achievementModal) {

        closeAchievement();

    }

});


/* =========================================
   14. CLOSE MENU AND POPUPS USING ESCAPE
========================================= */

/* JavaScript Keyboard Event:
   Detects a key pressed on the keyboard.

   event.key:
   Identifies the key pressed by the user.

   classList.contains():
   Checks whether an element has a specific class. */

document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {


        /* Selects the hamburger menu */

        let sideMenu = document.getElementById("sideMenu");


        /* Selects the popup elements */

        let notePopup = document.getElementById("notePopup");

        let imageModal = document.getElementById("imageModal");

        let achievementModal = document.getElementById(
            "achievementModal"
        );


        /* Closes the hamburger menu */

        if (sideMenu && sideMenu.classList.contains("active")) {

            closeMenu();

            return;

        }


        /* Closes the personal letter */

        if (notePopup && notePopup.style.display === "flex") {

            closeNote();

        }


        /* Closes the gallery photograph */

        if (imageModal && imageModal.style.display === "flex") {

            closeImage();

        }


        /* Closes the achievement photograph */

        if (
            achievementModal &&
            achievementModal.style.display === "flex"
        ) {

            closeAchievement();

        }

    }

});


/* =========================================
   15. BACK TO TOP BUTTON
========================================= */

/* JavaScript Scroll Event:
   Detects when the user scrolls the webpage. */

window.addEventListener("scroll", function () {

    let topButton = document.getElementById("topBtn");


    /* Checks whether the button exists */

    if (topButton) {


        /* window.scrollY:
           Gets the vertical scrolling position.

           Displays the button after scrolling
           more than 300 pixels. */

        if (window.scrollY > 300) {

            topButton.style.display = "block";

        } else {

            topButton.style.display = "none";

        }

    }

});


/* =========================================
   SMOOTH SCROLL TO TOP
========================================= */

/* JavaScript window.scrollTo():
   Scrolls to a specified webpage position. */

function scrollToTop() {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

}


/* =========================================
   16. INITIALIZE PHOTOGRAPH GALLERY
========================================= */

/* Displays the first six photographs
   when the Little Moments page is opened. */

if (document.getElementById("photoGrid")) {

    displayPhotos();

}


/* =========================================
   END OF JAVASCRIPT
========================================= */
