import { useState } from "react";
import { useApp } from "../../context/AppContext";
import { addTheater, updateTheater } from "../../utils";
import FormField from "../ui/FormField";

export default function AdminTheaterForm({ theaterToEdit = null, onSuccess = null }) {
  const { addToast } = useApp();
  const [formData, setFormData] = useState(
    theaterToEdit || {
      name: "",
      location: "",
      shows: ["10:00 AM", "1:30 PM", "7:30 PM"],
    }
  );
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleShowChange = (index, value) => {
    setFormData((prev) => {
      const newShows = [...prev.shows];
      newShows[index] = value;
      return { ...prev, shows: newShows };
    });
  };

  const addShow = () => {
    setFormData((prev) => ({
      ...prev,
      shows: [...prev.shows, ""],
    }));
  };

  const removeShow = (index) => {
    setFormData((prev) => ({
      ...prev,
      shows: prev.shows.filter((_, i) => i !== index),
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      if (!formData.name || !formData.location || formData.shows.some((s) => !s)) {
        throw new Error("Please fill in all fields");
      }

      if (theaterToEdit?.id) {
        updateTheater(theaterToEdit.id, formData);
        addToast("Theater updated successfully", "success");
      } else {
        addTheater(formData);
        addToast("Theater added successfully", "success");
      }

      setFormData({
        name: "",
        location: "",
        shows: ["10:00 AM", "1:30 PM", "7:30 PM"],
      });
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
        {theaterToEdit ? "Edit Theater" : "Add New Theater"}
      </h2>

      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
        {/* Theater Name */}
        <FormField label="Theater Name">
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="e.g., PVR Cinemas"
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

        {/* Location */}
        <FormField label="Location">
          <input
            type="text"
            name="location"
            value={formData.location}
            onChange={handleChange}
            placeholder="e.g., Central Area"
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

        {/* Show Times */}
        <FormField label="Show Times">
          <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
            {formData.shows.map((show, index) => (
              <div key={index} style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
                <input
                  type="time"
                  value={show}
                  onChange={(e) => handleShowChange(index, e.target.value)}
                  style={{
                    flex: 1,
                    padding: "0.75rem",
                    borderRadius: "var(--radius)",
                    border: "1px solid var(--border)",
                    fontSize: "0.875rem",
                    background: "var(--bg)",
                  }}
                  required
                />
                {formData.shows.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeShow(index)}
                    style={{
                      padding: "0.5rem 0.75rem",
                      borderRadius: "var(--radius)",
                      background: "var(--danger)",
                      color: "white",
                      border: "none",
                      cursor: "pointer",
                      fontSize: "0.875rem",
                    }}
                  >
                    Remove
                  </button>
                )}
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={addShow}
            style={{
              marginTop: "0.75rem",
              padding: "0.5rem 1rem",
              borderRadius: "var(--radius)",
              background: "var(--primary-light)",
              color: "var(--primary-accent)",
              border: "1px solid var(--primary)",
              fontWeight: 600,
              cursor: "pointer",
              fontSize: "0.875rem",
              transition: "all 0.2s",
            }}
          >
            + Add Show Time
          </button>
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
          {isSubmitting ? "Saving..." : theaterToEdit ? "Update Theater" : "Add Theater"}
        </button>
      </form>
    </div>
  );
}
