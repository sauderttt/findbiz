const mobileToggle = document.getElementById("mobile-toggle");
const mobileDrawer = document.getElementById("mobile-drawer");

if (mobileToggle && mobileDrawer) {
  mobileToggle.addEventListener("click", () => {
    mobileDrawer.classList.toggle("hidden");
  });

  // Automatically close the menu when clicking a navigation anchor link
  mobileDrawer.querySelectorAll("a").forEach((anchor) => {
    anchor.addEventListener("click", () => {
      mobileDrawer.classList.add("hidden");
    });
  });
}

//  Interactive Search Validation Engine

const searchBtn = document.getElementById("search-action");
const searchInput = document.getElementById("search-input");

if (searchBtn && searchInput) {
  searchBtn.addEventListener("click", () => {
    const query = searchInput.value.trim().toLowerCase();

    if (query === "") {
      alert("Please enter a business category or keyword.");
      return;
    }

    // Feature expansion hook: scroll down to sections or log parameters cleanly
    console.log(
      `Query submitted to system core registry for matching loops: "${query}"`,
    );
    alert(`Searching registry database for "${query}"...`);
  });
}

//  Dynamic Navbar Shadow Transitions

const navbar = document.querySelector("nav");

if (navbar) {
  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      navbar.classList.add("shadow-lg", "bg-white/95");
      navbar.classList.remove("bg-white/90");
    } else {
      navbar.classList.remove("shadow-lg", "bg-white/95");
      navbar.classList.add("bg-white/90");
    }
  });
}

//  Smooth Reveal Animation (Intersection Observer)

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        // Remove the displacement and transparency states
        entry.target.classList.remove("opacity-0", "translate-y-10");
        entry.target.classList.add("opacity-100", "translate-y-0");

        // Unobserve the node after the animation fires once
        revealObserver.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.15,
    rootMargin: "0px 0px -50px 0px", // Triggers slightly before the element enters view fully
  },
);

document.querySelectorAll(".reveal").forEach((el) => {
  revealObserver.observe(el);
});

// Back To Top Floating Utility

const backToTopBtn = document.getElementById("backToTop");

if (backToTopBtn) {
  window.addEventListener("scroll", () => {
    if (window.scrollY > 400) {
      backToTopBtn.classList.remove(
        "hidden",
        "opacity-0",
        "pointer-events-none",
      );
      backToTopBtn.classList.add("opacity-100", "pointer-events-auto");
    } else {
      backToTopBtn.classList.add("opacity-0", "pointer-events-none");
      // Give time for fade out transition before applying complete hide status
      setTimeout(() => {
        if (window.scrollY <= 400) backToTopBtn.classList.add("hidden");
      }, 300);
    }
  });

  backToTopBtn.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  });
}

// ==========================================
// Contact Form Submission Validation Engine
// ==========================================
const contactForm = document.getElementById("directory-contact-form");

if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault(); // Intercept browser page refresh behavior

    // Capture field elements dynamically
    const nameVal = document.getElementById("contact-name")?.value.trim();
    const emailVal = document.getElementById("contact-email")?.value.trim();
    const msgVal = document.getElementById("contact-message")?.value.trim();
    const bizNameVal = document
      .getElementById("contact-biz-name")
      ?.value.trim();

    // Basic clean sanity checks
    if (!nameVal || !emailVal || !msgVal) {
      alert("Please fill out all required fields (Name, Email, and Message).");
      return;
    }

    // Simple runtime email check pattern
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(emailVal)) {
      alert("Please enter a valid email address.");
      return;
    }

    // Submission success state logic mock hook
    console.log("Dispatching request payload to operational cluster setup...", {
      sender: nameVal,
      email: emailVal,
      company: bizNameVal || "Not Specified",
      message: msgVal,
    });

    alert(`Thank you, ${nameVal}! Your message has been sent successfully.`);

    // Reset the form layout state back to original empty configuration
    contactForm.reset();
  });
}
