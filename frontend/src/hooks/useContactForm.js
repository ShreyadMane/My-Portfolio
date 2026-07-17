import { useState } from "react";
import { sendEmail } from "../lib/emailClient";

export function useContactForm() {
  const [status, setStatus] = useState("idle"); // idle, sending, success, error
  const [errorMsg, setErrorMsg] = useState("");

  const validate = (formData) => {
    if (!formData.name.trim()) return "Name is required.";
    if (!formData.email.trim()) return "Email is required.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) return "Invalid email format.";
    if (!formData.message.trim()) return "Message is required.";
    if (formData.message.length > 2000) return "Message is too long (max 2000 characters).";
    if (formData.honeypot) return "Bot detected."; // honeypot
    return null;
  };

  const submit = async (formData) => {
    const error = validate(formData);
    if (error) {
      if (error === "Bot detected.") {
        // Silently fail for bots
        setStatus("success");
        return;
      }
      setStatus("error");
      setErrorMsg(error);
      return;
    }

    setStatus("sending");
    setErrorMsg("");

    try {
      await sendEmail({
        name: formData.name,
        email: formData.email,
        message: formData.message,
      });
      setStatus("success");
    } catch (err) {
      console.error("Email send error:", err);
      setStatus("error");
      setErrorMsg("Failed to send message. Please try again.");
    }
  };

  const reset = () => {
    setStatus("idle");
    setErrorMsg("");
  };

  return { submit, status, errorMsg, reset };
}
