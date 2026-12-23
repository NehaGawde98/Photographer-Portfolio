import React from "react";
import  useContactForm  from '/src/hooks/useContactForm';
import axios from 'axios'
import { useState } from "react";
import './Contact.css'

const inputFields = [
  { placeholder: "Your Name", name: "name", type: "text" },
  { placeholder: "Email Address", name: "email", type: "email" },
  {
    placeholder: "Project Type (Architecture / Interior / Aerial)",
    name: "type",
    type: "text",
  },
];

const Contact = () => {
  const { form, handleChange, sendMessage } = useContactForm();

  const [sent, setSent] = useState(false);
  
  if (sent) {
  return (
    <div className="success">
      <div style={{ fontSize: 32, marginBottom: 16 }}>✓</div>
      <div style={{ fontSize: 13, letterSpacing: 2 }}>
        MESSAGE SENT — I'll be in touch shortly.
      </div>
    </div>
  );
}


const contact = async () => {

try {
  const response = await axios.post('http://localhost:5000/api/v1/contact',form);

  console.log(response.data);
  setSent(true); // Show success screen

} catch (error) {

console.error(error);

alert("Failed to send message");

}

};



  return (
    <div className="content">
        <div className="div1">
            <div className="div2">
        <div className="header1">GET IN TOUCH</div>
            <div className="header3">Contact</div>
            </div>
    <div className="container">
      {inputFields.map((field) => (
        <input
          key={field.name}
          {...field}
          name={field.name}
          value={form[field.name]}
          onChange={handleChange}
          className="input"
        />
      ))}

      <textarea
        name="message"
        placeholder="Tell me about your project..."
        value={form.message}
        onChange={handleChange}
        className="textarea"
      />

      <button
        className="button"
        onClick={contact}
        onMouseEnter={(e) =>
          (e.currentTarget.style.background = "#4a3e38")
        }
        onMouseLeave={(e) =>
          (e.currentTarget.style.background = "#2c2420")
        }
      >
        Send Message →
      </button>
    </div>
    </div>
    </div>
    
  );
};

export default Contact;