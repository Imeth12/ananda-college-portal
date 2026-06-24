// Ananda College School Portal

"use strict";

document.addEventListener("DOMContentLoaded", () => {
    const body = document.body;
    const menuButton = document.getElementById("menu-button");
    const navigation = document.getElementById("navigation");
    const navLinks = navigation.querySelectorAll("a");
    const backToTop = document.getElementById("back-to-top");

    // Responsive navigation
    menuButton.addEventListener("click", () => {
        const isOpen = navigation.classList.toggle("open");
        menuButton.setAttribute("aria-expanded", String(isOpen));
        menuButton.textContent = isOpen ? "✕" : "☰";
        body.classList.toggle("menu-open", isOpen);
    });

    navLinks.forEach((link) => {
        link.addEventListener("click", () => {
            navigation.classList.remove("open");
            menuButton.setAttribute("aria-expanded", "false");
            menuButton.textContent = "☰";
            body.classList.remove("menu-open");
        });
    });

    // Dynamic date and year
    const today = new Date();

    document.getElementById("current-date").textContent =
        today.toLocaleDateString("en-GB", {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric"
        });

    document.getElementById("current-year").textContent = today.getFullYear();

    // Progress bar animation
    setTimeout(() => {
        document.querySelectorAll(".progress-bar span").forEach((bar) => {
            bar.style.width = `${bar.dataset.width}%`;
        });
    }, 300);

    // Announcement filtering
    const announcementFilter = document.getElementById("announcement-filter");
    const announcementCards = document.querySelectorAll(".announcement-card");

    announcementFilter.addEventListener("change", () => {
        const selected = announcementFilter.value;

        announcementCards.forEach((card) => {
            card.hidden =
                selected !== "all" && card.dataset.category !== selected;
        });
    });

    // Schedule filtering
    const dayFilter = document.getElementById("day-filter");
    const gradeFilter = document.getElementById("grade-filter");
    const scheduleRows = document.querySelectorAll(".schedule-row");
    const scheduleEmpty = document.getElementById("schedule-empty");

    function filterSchedule() {
        let visibleRows = 0;

        scheduleRows.forEach((row) => {
            const dayMatches =
                dayFilter.value === "all" ||
                row.dataset.day === dayFilter.value;

            const gradeMatches =
                gradeFilter.value === "all" ||
                row.dataset.grade === gradeFilter.value;

            const shouldShow = dayMatches && gradeMatches;
            row.hidden = !shouldShow;

            if (shouldShow) {
                visibleRows += 1;
            }
        });

        scheduleEmpty.hidden = visibleRows !== 0;
    }

    dayFilter.addEventListener("change", filterSchedule);
    gradeFilter.addEventListener("change", filterSchedule);

    // Teacher search
    const teacherSearch = document.getElementById("teacher-search");
    const teacherCards = document.querySelectorAll(".teacher-card");
    const teacherEmpty = document.getElementById("teacher-empty");

    teacherSearch.addEventListener("input", () => {
        const searchText = teacherSearch.value.trim().toLowerCase();
        let visibleTeachers = 0;

        teacherCards.forEach((card) => {
            const matches = card.dataset.search.includes(searchText);
            card.hidden = !matches;

            if (matches) {
                visibleTeachers += 1;
            }
        });

        teacherEmpty.hidden = visibleTeachers !== 0;
    });

    // Event modal
    const eventModal = document.getElementById("event-modal");
    const modalClose = document.getElementById("modal-close");
    const modalOverlay = document.getElementById("modal-overlay");

    const events = {
        sports: {
            category: "Sports",
            title: "Annual Sports Meet",
            date: "20 July 2026 · 8:00 AM",
            location: "Location: School Ground",
            description:
                "Students will compete in track, field and house events during the annual sports meet."
        },
        science: {
            category: "Academic",
            title: "Science Exhibition",
            date: "5 August 2026 · 9:00 AM",
            location: "Location: Main Hall",
            description:
                "Students will present science experiments, models and technology projects."
        },
        meeting: {
            category: "Meeting",
            title: "Parent-Teacher Meeting",
            date: "12 August 2026 · 2:00 PM",
            location: "Location: Classrooms",
            description:
                "Parents may meet class and subject teachers to discuss academic progress."
        },
        concert: {
            category: "Entertainment",
            title: "School Concert",
            date: "25 August 2026 · 5:30 PM",
            location: "Location: Main Auditorium",
            description:
                "The concert will feature music, drama and dance performances by students."
        }
    };

    let lastFocusedButton = null;

    function openModal(eventId, button) {
        const event = events[eventId];

        if (!event) {
            return;
        }

        lastFocusedButton = button;
        document.getElementById("modal-category").textContent = event.category;
        document.getElementById("modal-title").textContent = event.title;
        document.getElementById("modal-date").textContent = event.date;
        document.getElementById("modal-location").textContent = event.location;
        document.getElementById("modal-description").textContent =
            event.description;

        eventModal.hidden = false;
        body.classList.add("modal-open");
        modalClose.focus();
    }

    function closeModal() {
        eventModal.hidden = true;
        body.classList.remove("modal-open");

        if (lastFocusedButton) {
            lastFocusedButton.focus();
        }
    }

    document.querySelectorAll(".event-button").forEach((button) => {
        button.addEventListener("click", () => {
            openModal(button.dataset.event, button);
        });
    });

    modalClose.addEventListener("click", closeModal);
    modalOverlay.addEventListener("click", closeModal);

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && !eventModal.hidden) {
            closeModal();
        }
    });

    // Form validation helpers
    function setError(input, message) {
        const error = document.getElementById(`${input.id}-error`);

        if (error) {
            error.textContent = message;
        }

        input.classList.toggle("invalid", Boolean(message));
    }

    function validEmail(value) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
    }

    function validPhone(value) {
        return /^[+\d][\d\s()-]{7,18}$/.test(value.trim());
    }

    // Prevent future date of birth
    const studentDob = document.getElementById("student-dob");
    studentDob.max = today.toISOString().split("T")[0];

    // Student registration form
    const registrationForm = document.getElementById("registration-form");
    const registrationSuccess = document.getElementById(
        "registration-success"
    );

    const registrationRules = {
        "student-name": {
            message: "Enter the student's full name.",
            validate: (value) => value.trim().length >= 3
        },
        "student-dob": {
            message: "Select a valid date of birth.",
            validate: (value) =>
                Boolean(value) &&
                value <= today.toISOString().split("T")[0]
        },
        "student-gender": {
            message: "Select a gender option.",
            validate: (value) => Boolean(value)
        },
        "guardian-name": {
            message: "Enter the guardian's name.",
            validate: (value) => value.trim().length >= 3
        },
        "guardian-email": {
            message: "Enter a valid email address.",
            validate: validEmail
        },
        "guardian-phone": {
            message: "Enter a valid phone number.",
            validate: validPhone
        },
        "student-address": {
            message: "Enter the home address.",
            validate: (value) => value.trim().length >= 8
        },
        "student-grade": {
            message: "Select a grade.",
            validate: (value) => Boolean(value)
        },
        "emergency-name": {
            message: "Enter the emergency contact name.",
            validate: (value) => value.trim().length >= 3
        },
        "emergency-phone": {
            message: "Enter a valid emergency contact number.",
            validate: validPhone
        }
    };

    function validateRegistrationField(id) {
        const input = document.getElementById(id);
        const rule = registrationRules[id];
        const valid = rule.validate(input.value);

        setError(input, valid ? "" : rule.message);
        return valid;
    }

    registrationForm.addEventListener("submit", (event) => {
        event.preventDefault();

        const results = Object.keys(registrationRules).map(
            validateRegistrationField
        );

        const terms = document.getElementById("terms");
        const termsError = document.getElementById("terms-error");

        if (!terms.checked) {
            termsError.textContent = "Please confirm the information.";
            results.push(false);
        } else {
            termsError.textContent = "";
            results.push(true);
        }

        if (results.includes(false)) {
            const firstInvalid = registrationForm.querySelector(".invalid");

            if (firstInvalid) {
                firstInvalid.focus();
            }

            registrationSuccess.hidden = true;
            return;
        }

        registrationSuccess.hidden = false;
        registrationForm.reset();

        registrationForm.querySelectorAll(".error").forEach((error) => {
            error.textContent = "";
        });

        registrationForm.querySelectorAll(".invalid").forEach((field) => {
            field.classList.remove("invalid");
        });

        registrationSuccess.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });
    });

    // Contact form
    const contactForm = document.getElementById("contact-form");
    const contactSuccess = document.getElementById("contact-success");

    contactForm.addEventListener("submit", (event) => {
        event.preventDefault();

        const contactName = document.getElementById("contact-name");
        const contactEmail = document.getElementById("contact-email");
        const contactSubject = document.getElementById("contact-subject");
        const contactMessage = document.getElementById("contact-message");

        let valid = true;

        if (contactName.value.trim().length < 2) {
            setError(contactName, "Enter your name.");
            valid = false;
        } else {
            setError(contactName, "");
        }

        if (!validEmail(contactEmail.value)) {
            setError(contactEmail, "Enter a valid email address.");
            valid = false;
        } else {
            setError(contactEmail, "");
        }

        if (contactSubject.value.trim().length < 3) {
            setError(contactSubject, "Enter a subject.");
            valid = false;
        } else {
            setError(contactSubject, "");
        }

        if (contactMessage.value.trim().length < 10) {
            setError(contactMessage, "Enter a longer message.");
            valid = false;
        } else {
            setError(contactMessage, "");
        }

        if (!valid) {
            contactSuccess.hidden = true;
            return;
        }

        contactSuccess.hidden = false;
        contactForm.reset();
    });

    // Active navigation and back-to-top button
    const sections = document.querySelectorAll("main section[id]");

    window.addEventListener(
        "scroll",
        () => {
            backToTop.hidden = window.scrollY < 500;

            let currentSection = "";

            sections.forEach((section) => {
                if (window.scrollY >= section.offsetTop - 140) {
                    currentSection = section.id;
                }
            });

            navLinks.forEach((link) => {
                link.classList.toggle(
                    "active",
                    link.getAttribute("href") === `#${currentSection}`
                );
            });
        },
        { passive: true }
    );

    backToTop.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
});
