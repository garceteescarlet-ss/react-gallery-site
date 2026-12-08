import { useState } from 'react';

// 🐉 Contact page component
export default function Contact() {
  // 🐉 state variable: shows a thank-you message after submitting
  const [sent, setSent] = useState(false);

  // 🐉 submit function
  function handleSubmit(event) {
    // 🐉 stops the page from refreshing
    event.preventDefault();
    setSent(true);
  }

  return (
    <div>
      <h1>Contact</h1>
      {/* 🐉 if the form was sent, show a thank-you, if not, show the form */}
      {sent ? (
        <p>Thank you.</p>
      ) : (
        <form className="contact-form" onSubmit={handleSubmit}>
          <input type="text" placeholder="Name" required />
          <input type="email" placeholder="Email" required />
          <textarea placeholder="Message" rows="5" required></textarea>
          <button type="submit">Send</button>
        </form>
      )}
    </div>
  );
}