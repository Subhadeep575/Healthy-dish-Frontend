// =============================
// EmailJS Init
// =============================

emailjs.init("MH_zmfJ3h6GuzUFLf");

// =============================
// Elements
// =============================

const form = document.getElementById("contactForm");

const sendBtn = document.getElementById("sendBtn");

const nameInput = document.getElementById("name");

const emailInput = document.getElementById("email");

const messageInput = document.getElementById("message");

// =============================
// Submit
// =============================

form.addEventListener("submit", sendEmail);

async function sendEmail(e) {
  e.preventDefault();

  const name = nameInput.value.trim();

  const email = emailInput.value.trim();

  const message = messageInput.value.trim();

  // Validation

  if (!name || !email || !message) {
    Swal.fire({
      icon: "error",
      title: "Failed!",
      text: "Please fill all fields.",
      confirmButtonColor: "#dc2626",
      confirmButtonText: "OK",
    });
    return;
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailPattern.test(email)) {
    Swal.fire({
      icon: "error",
      title: "Failed!",
      text: "Enter valid email.",
      confirmButtonColor: "#dc2626",
      confirmButtonText: "OK",
    });

    return;
  }

  sendBtn.disabled = true;

  sendBtn.textContent = "Sending...";

  try {
    await emailjs.send("service_ea0t2zp", "template_59vjl2l", {
      from_name: name,
      from_email: email,
      message: message,
    });

    Swal.fire({
      icon: "success",
      title: "Message Sent!",
      text: "Your message has been sent successfully.",
      confirmButtonColor: "#16a34a",
      confirmButtonText: "OK",
    });

    form.reset();
  } catch (err) {
    console.log(err);

    Swal.fire({
      icon: "error",
      title: "Failed!",
      text: "Unable to send your message. Please try again.",
      confirmButtonColor: "#dc2626",
      confirmButtonText: "OK",
    });
  }

  sendBtn.disabled = false;

  sendBtn.textContent = "Send Message";
}
