import { useState } from "react";

const useContactForm = () => {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    type: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const sendMessage = () => {
    // you can add API call here later
    setSent(true);
  };

  const resetForm = () => {
    setForm({
      name: "",
      email: "",
      type: "",
      message: "",
    });
    setSent(false);
  };

  return {
    form,
    sent,
    handleChange,
    sendMessage,
    resetForm,
  };
};

export default useContactForm;