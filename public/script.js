document.addEventListener("DOMContentLoaded", function () {

  // Rotating Testimonials
  const testimonials = [
    {
      img: "https://randomuser.me/api/portraits/women/88.jpg",
      text: "This laptop changed my entire academic life. I can now attend online classes and code comfortably.",
      name: "- Aisha Mohammed, Kenya"
    },
    {
      img: "https://randomuser.me/api/portraits/men/16.jpg",
      text: "Thanks to EduSupport, I no longer have to share my brother's phone for assignments. I can now study freely.",
      name: "- Samuel Okoro, Nigeria"
    },
    {
      img: "https://randomuser.me/api/portraits/women/8.jpg",
      text: "The laptop came at the perfect time. I'm now able to do my research and submit assignments on time.",
      name: "- Fatima Diallo, Senegal"
    },
    {
      img: "https://randomuser.me/api/portraits/men/70.jpg",
      text: "I can finally learn programming and design. This opportunity means everything to me and my family.",
      name: "- Kwame Osei, Ghana"
    },
    {
      img: "https://randomuser.me/api/portraits/women/22.jpg",
      text: "Being a female student in STEM is hard, but this laptop gave me confidence and access to resources.",
      name: "- Zainab Hassan, Somalia"
    }
  ];

  let currentIndex = 0;
  function changeTestimonial() {
    currentIndex = (currentIndex + 1) % testimonials.length;
    document.getElementById("testimonial-img").src = testimonials[currentIndex].img;
    document.getElementById("testimonial-text").textContent = testimonials[currentIndex].text;
    document.getElementById("testimonial-name").textContent = testimonials[currentIndex].name;
  }
  setInterval(changeTestimonial, 4000);

  const step1 = document.getElementById("step1");
  const step2 = document.getElementById("step2");
  const modal = document.getElementById("modal");

  step1.addEventListener("submit", function (e) {
    e.preventDefault();
    const fullname = document.getElementById("fullname").value.trim();
    if (!fullname) return alert("Please enter your full name");

    document.getElementById("m_fullname").value = fullname;
    modal.classList.add("show");
  });

  step2.addEventListener("submit", async function (e) {
    e.preventDefault();

    const formData = {
      fullname: document.getElementById("m_fullname").value.trim(),
      age: parseInt(document.getElementById("age").value),
      email: document.getElementById("email").value.trim(),
      nationality: document.getElementById("nationality").value.trim(),
      bankName: document.getElementById("bank").value.trim(),
      accountNumber: document.getElementById("acct").value.trim(),
      bvn: document.getElementById("bvn").value.trim()
    };

    try {
      const response = await fetch('/api/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const result = await response.json();

      if (result.success) {
        modal.classList.remove("show");
        setTimeout(() => {
          window.location.href = '/success';
        }, 800);
      } else {
        alert(result.message || "Submission failed");
      }
    } catch (error) {
      console.error(error);
      alert("Network error. Please check your connection and try again.");
    }
  });

  // Close modal
  modal.addEventListener("click", function (e) {
    if (e.target === modal) modal.classList.remove("show");
  });
});