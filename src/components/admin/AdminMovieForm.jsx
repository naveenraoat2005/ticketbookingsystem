import { useState } from "react";
import { useApp } from "../../context/AppContext";
import { addMovie, updateMovie } from "../../utils";
import FormField from "../ui/FormField";

export default function AdminMovieForm({ movieToEdit = null, onSuccess = null }) {
  const { addToast } = useApp();
  const [formData, setFormData] = useState(
    movieToEdit || {
      title: "",
      image: null,
      language: "English",
      genre: "Action",
      rating: 8.0,
      price: 250,
    }
  );
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [imagePreview, setImagePreview] = useState(movieToEdit?.image || null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === "rating" || name === "price" ? parseFloat(value) : value,
    }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      // Validate file type
      if (!file.type.startsWith("image/")) {
        addToast("Please select an image file", "error");
        return;
      }

      // Validate file size (max 1MB)
      if (file.size > 1024 * 1024) {
        addToast("Image size must be less than 1MB", "error");
        return;
      }

      const reader = new FileReader();
      reader.onload = (event) => {
        const base64String = event.target?.result;
        setFormData((prev) => ({
          ...prev,
          image: base64String,
        }));
        setImagePreview(base64String);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      if (movieToEdit?.id) {
        updateMovie(movieToEdit.id, formData);
        addToast("Movie updated successfully", "success");
      } else {
        addMovie(formData);
        addToast("Movie added successfully", "success");
      }
      setFormData({
        title: "",
        image: null,
        language: "English",
        genre: "Action",
        rating: 8.0,
        price: 250,
      });
      setImagePreview(null);
      onSuccess?.();
    } catch (error) {
      addToast(error.message, "error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      style={{
        background: "var(--card)",
        borderRadius: "var(--radius)",
        padding: "2rem",
        boxShadow: "var(--shadow-md)",
      }}
    >
      <h2 style={{ marginBottom: "1.5rem", fontSize: "1.25rem", fontWeight: 700 }}>
        {movieToEdit ? "Edit Movie" : "Add New Movie"}
      </h2>

      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
        {/* Title */}
        <FormField label="Movie Title">
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="e.g., Quantum Nexus"
            style={{
              width: "100%",
              padding: "0.75rem 1rem",
              borderRadius: "var(--radius)",
              border: "1px solid var(--border)",
              fontSize: "0.875rem",
              background: "var(--bg)",
            }}
            required
          />
        </FormField>

        {/* Movie Image */}
        <FormField label="Movie Image">
          <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              style={{
                width: "100%",
                padding: "0.75rem 1rem",
                borderRadius: "var(--radius)",
                border: "1px solid var(--border)",
                fontSize: "0.875rem",
                background: "var(--bg)",
                cursor: "pointer",
              }}
            />
            {imagePreview && (
              <div
                style={{
                  aspectRatio: "2/3",
                  backgroundImage: `url(${imagePreview})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  borderRadius: "var(--radius)",
                  border: "1px solid var(--border)",
                }}
              />
            )}
          </div>
        </FormField>

        {/* Language */}
        <FormField label="Language">
          <select
            name="language"
            value={formData.language}
            onChange={handleChange}
            style={{
              width: "100%",
              padding: "0.75rem",
              borderRadius: "var(--radius)",
              border: "1px solid var(--border)",
              fontSize: "0.875rem",
              background: "var(--bg)",
            }}
          >
            <option>English</option>
            <option>Hindi</option>
            <option>Tamil</option>
            <option>Telugu</option>
            <option>Marathi</option>
          </select>
        </FormField>

        {/* Genre */}
        <FormField label="Genre">
          <select
            name="genre"
            value={formData.genre}
            onChange={handleChange}
            style={{
              width: "100%",
              padding: "0.75rem",
              borderRadius: "var(--radius)",
              border: "1px solid var(--border)",
              fontSize: "0.875rem",
              background: "var(--bg)",
            }}
          >
            <option>Action</option>
            <option>Romance</option>
            <option>Sci-Fi</option>
            <option>Thriller</option>
            <option>Drama</option>
            <option>Comedy</option>
            <option>Mystery</option>
            <option>Crime</option>
          </select>
        </FormField>

        {/* Rating */}
        <FormField label="Rating (0-10)">
          <input
            type="number"
            name="rating"
            value={formData.rating}
            onChange={handleChange}
            min="0"
            max="10"
            step="0.1"
            style={{
              width: "100%",
              padding: "0.75rem 1rem",
              borderRadius: "var(--radius)",
              border: "1px solid var(--border)",
              fontSize: "0.875rem",
              background: "var(--bg)",
            }}
            required
          />
        </FormField>

        {/* Price */}
        <FormField label="Price (₹)">
          <input
            type="number"
            name="price"
            value={formData.price}
            onChange={handleChange}
            min="100"
            step="10"
            style={{
              width: "100%",
              padding: "0.75rem 1rem",
              borderRadius: "var(--radius)",
              border: "1px solid var(--border)",
              fontSize: "0.875rem",
              background: "var(--bg)",
            }}
            required
          />
        </FormField>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isSubmitting}
          style={{
            padding: "0.75rem 1.5rem",
            borderRadius: "var(--radius)",
            background: isSubmitting ? "var(--muted)" : "linear-gradient(135deg, var(--primary), var(--primary-dark))",
            color: "white",
            border: "none",
            fontWeight: 600,
            cursor: isSubmitting ? "not-allowed" : "pointer",
            transition: "all 0.2s",
            marginTop: "1rem",
          }}
        >
          {isSubmitting ? "Saving..." : movieToEdit ? "Update Movie" : "Add Movie"}
        </button>
      </form>
    </div>
  );
}
