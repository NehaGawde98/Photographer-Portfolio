import { useState } from "react";

const AdminGallery =() => {

  const [title, setTitle] = useState("");

  const [category, setCategory] = useState("");

  const [image, setImage] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();

    formData.append("title", title);

    formData.append("category", category);

    formData.append("image", image);

    console.log(formData);

    // POST API later
  };

  return (
    <>
      <h2>Gallery Manager</h2>

      <form onSubmit={handleSubmit}>

        <input
          placeholder="Title"
          onChange={(e) =>
            setTitle(e.target.value)}
        />

        <input
          placeholder="Category"
          onChange={(e) =>
            setCategory(e.target.value)}
        />

        <input
          type="file"
          onChange={(e) =>
            setImage(e.target.files[0])}
        />

        <button>
          Upload
        </button>

      </form>
    </>
  );
}

export default AdminGallery