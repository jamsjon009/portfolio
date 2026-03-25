import { useState } from "react";

export const useEmailService = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
    subject: "Portfolio Message"
  });

  const [formStatus, setFormStatus] = useState("idle");

  const handleInputChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const sendEmail = async (e) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.message) return;

    setFormStatus("sending");

    try {
      // simulate api call
      await new Promise((resolve) => setTimeout(resolve, 2000));

      console.log("Email sent to jamsjon009@gmail.com:", formData);

      setFormStatus("success");
      setFormData({ name: "", email: "", message: "", subject: "Portfolio Message" });

      setTimeout(() => setFormStatus("idle"), 5000);

    } catch (error) {
      setFormStatus("error");
      setTimeout(() => setFormStatus("idle"), 5000);
    }
  };

  return {
    formData,
    formStatus,
    handleInputChange,
    sendEmail
  };
};