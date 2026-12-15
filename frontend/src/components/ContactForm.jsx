import { useState } from "react";
import ActionButton from "./ActionButton";
import StatusMessage from "./StatusMessage";

function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [formError, setFormError] = useState("");
  const [formSuccess, setFormSuccess] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();

    if (isSubmitting) {
      return;
    }

    setFormError("");
    setFormSuccess("");

    if (name.trim() === "") {
      setFormError("Please enter your name.");
      return;
    }

    if (!email.includes("@")) {
      setFormError("Please enter a valid email.");
      return;
    }

    if (message.trim() === "") {
      setFormError("Please enter a message.");
      return;
    }

    const contactMessage = {
      name: name.trim(),
      email: email.trim(),
      message: message.trim()
    };

    setIsSubmitting(true);

    fetch("http://localhost:8080/api/contact", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(contactMessage)
    })
      .then((response) => {
        if (response.status === 400) {
          throw new Error("Please check your contact information.");
        }

        if (!response.ok) {
          throw new Error("Unable to submit your message.");
        }

        setFormSuccess("Message submitted successfully!");

        setName("");
        setEmail("");
        setMessage("");
      })
      .catch((error) => {
        setFormError(error.message);
      })
      .finally(() => {
        setIsSubmitting(false);
      });
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <label htmlFor="name">Name:</label>

      <input
        id="name"
        type="text"
        value={name}
        onChange={(event) => setName(event.target.value)}
        maxLength={100}
        disabled={isSubmitting}
        required
      />

      <label htmlFor="email">Email:</label>

      <input
        id="email"
        type="email"
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        maxLength={254}
        disabled={isSubmitting}
        required
      />

      <label htmlFor="message">Message:</label>

      <textarea
        id="message"
        value={message}
        onChange={(event) => setMessage(event.target.value)}
        maxLength={2000}
        disabled={isSubmitting}
        required
      />

      <ActionButton
        type="submit"
        disabled={isSubmitting}
      >
        {isSubmitting ? "Submitting..." : "Submit"}
      </ActionButton>

      <StatusMessage message={formError} type="error" />
      <StatusMessage message={formSuccess} />
    </form>
  );
}

export default ContactForm;