
import { useEffect, useState } from "react";
import { Plus, Pencil, Trash2, X, Save, RefreshCw } from "lucide-react";
import { adminApi } from "../services/adminApi";

const EMPTY_ITEM = {
  title: "",
  slug: "",
  status: "draft",
  sort_order: 0,
  content: {}
};

export default function ContentManager({
  type,
  heading,
  description
}) {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState(EMPTY_ITEM);
  const [editingId, setEditingId] = useState(null);
  const [contentText, setContentText] = useState("{}");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [formOpen, setFormOpen] = useState(false);

  async function loadItems() {
    setLoading(true);
    setError("");

    try {
      const result = await adminApi.list(type);
      setItems(result.items || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadItems();
  }, [type]);

  function openNewForm() {
    setEditingId(null);
    setForm(EMPTY_ITEM);
    setContentText("{}");
    setError("");
    setSuccess("");
    setFormOpen(true);
  }

  function openEditForm(item) {
    setEditingId(item.id);
    setForm({
      title: item.title || "",
      slug: item.slug || "",
      status: item.status || "draft",
      sort_order: item.sort_order ?? 0
    });
    setContentText(
      JSON.stringify(item.content || {}, null, 2)
    );
    setError("");
    setSuccess("");
    setFormOpen(true);
  }

  async function handleSave(event) {
    event.preventDefault();
    setError("");
    setSuccess("");

    let parsedContent;

    try {
      parsedContent = JSON.parse(contentText);

      if (
        !parsedContent ||
        typeof parsedContent !== "object" ||
        Array.isArray(parsedContent)
      ) {
        throw new Error("Content must be a JSON object.");
      }
    } catch (err) {
      setError(err.message || "Please enter valid JSON.");
      return;
    }

    const payload = {
      ...form,
      slug: form.slug.trim(),
      content: parsedContent,
      sort_order: Number(form.sort_order)
    };

    setSaving(true);

    try {
      if (editingId) {
        await adminApi.update(type, editingId, payload);
        setSuccess("Content updated successfully.");
      } else {
        await adminApi.create(type, payload);
        setSuccess("Content created successfully.");
      }

      setFormOpen(false);
      setForm(EMPTY_ITEM);
      setContentText("{}");
      setEditingId(null);
      await loadItems();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(item) {
    const confirmed = window.confirm(
      `Delete "${item.title}"? This action cannot be undone.`
    );

    if (!confirmed) return;

    setError("");
    setSuccess("");

    try {
      await adminApi.delete(type, item.id);
      setSuccess("Content deleted.");
      await loadItems();
    } catch (err) {
      setError(err.message);
    }
  }

  function updateField(event) {
    const { name, value } = event.target;

    setForm((current) => ({
      ...current,
      [name]: name === "sort_order" ? value : value,
      ...(name === "title" && !editingId && !current.slug
        ? {
            slug: value
              .toLowerCase()
              .trim()
              .replace(/[^a-z0-9]+/g, "-")
              .replace(/^-|-$/g, "")
          }
        : {})
    }));
  }

  return (
    <section>
      <div className="admin-page-heading">
        <div>
          <p className="admin-eyebrow">CONTENT MANAGEMENT</p>
          <h1>{heading}</h1>
          <p>{description}</p>
        </div>

        <button
          className="admin-primary-button"
          onClick={openNewForm}
        >
          <Plus size={18} /> Add new
        </button>
      </div>

      {error && <div className="admin-alert" role="alert">{error}</div>}
      {success && <div className="admin-success" role="status">{success}</div>}

      {formOpen && (
        <form className="admin-panel admin-editor" onSubmit={handleSave}>
          <div className="admin-editor-heading">
            <h2>{editingId ? "Edit content" : "Create content"}</h2>
            <button
              type="button"
              className="admin-icon-button"
              onClick={() => setFormOpen(false)}
              aria-label="Close editor"
            >
              <X size={20} />
            </button>
          </div>

          <label htmlFor={`${type}-title`}>Title</label>
          <input
            id={`${type}-title`}
            name="title"
            value={form.title}
            onChange={updateField}
            maxLength={255}
            required
          />

          <label htmlFor={`${type}-slug`}>URL slug</label>
          <input
            id={`${type}-slug`}
            name="slug"
            value={form.slug}
            onChange={updateField}
            maxLength={180}
            placeholder="example-page"
            required
          />

          <div className="admin-form-grid">
            <div>
              <label htmlFor={`${type}-status`}>Publication status</label>
              <select
                id={`${type}-status`}
                name="status"
                value={form.status}
                onChange={updateField}
              >
                <option value="draft">Draft</option>
                <option value="published">Published</option>
              </select>
            </div>

            <div>
              <label htmlFor={`${type}-order`}>Display order</label>
              <input
                id={`${type}-order`}
                name="sort_order"
                type="number"
                value={form.sort_order}
                onChange={updateField}
              />
            </div>
          </div>

          <label htmlFor={`${type}-content`}>
            Content data (JSON)
          </label>
          <textarea
            id={`${type}-content`}
            className="admin-json-editor"
            value={contentText}
            onChange={(event) => setContentText(event.target.value)}
            rows={9}
            spellCheck="false"
            required
          />

          <p className="admin-field-help">
            Enter content as JSON. For example: {"{"}"description": "About our college"{"}"}.
          </p>

          <div className="admin-form-actions">
            <button
              type="button"
              className="admin-secondary-button"
              onClick={() => setFormOpen(false)}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="admin-primary-button"
              disabled={saving}
            >
              <Save size={17} />
              {saving ? "Saving..." : "Save content"}
            </button>
          </div>
        </form>
      )}

      <div className="admin-panel admin-table-panel">
        <div className="admin-table-heading">
          <div>
            <h2>All {heading}</h2>
            <p>{items.length} item(s)</p>
          </div>
          <button
            className="admin-icon-button"
            onClick={loadItems}
            aria-label="Refresh list"
          >
            <RefreshCw size={18} />
          </button>
        </div>

        {loading ? (
          <p className="admin-empty">Loading content...</p>
        ) : items.length === 0 ? (
          <div className="admin-empty">
            <p>No content has been added yet.</p>
            <button
              className="admin-secondary-button"
              onClick={openNewForm}
            >
              <Plus size={16} /> Add your first item
            </button>
          </div>
        ) : (
          <div className="admin-table-scroll">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Title</th>
                  <th>Status</th>
                  <th>Order</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {items.map((item) => (
                  <tr key={item.id}>
                    <td>
                      <strong>{item.title}</strong>
                      <small>/{item.slug}</small>
                    </td>
                    <td>
                      <span className={`admin-status ${item.status}`}>
                        {item.status}
                      </span>
                    </td>
                    <td>{item.sort_order}</td>
                    <td>
                      <div className="admin-row-actions">
                        <button
                          className="admin-icon-button"
                          onClick={() => openEditForm(item)}
                          aria-label={`Edit ${item.title}`}
                        >
                          <Pencil size={17} />
                        </button>
                        <button
                          className="admin-icon-button danger"
                          onClick={() => handleDelete(item)}
                          aria-label={`Delete ${item.title}`}
                        >
                          <Trash2 size={17} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
}
