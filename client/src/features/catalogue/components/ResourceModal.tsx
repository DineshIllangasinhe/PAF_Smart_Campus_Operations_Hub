import { useEffect, useState } from "react";
import type { Resource, ResourcePayload, ResourceStatus, ResourceType } from "../../../shared/types/resource";

interface Props {
  open: boolean;
  title: string;
  initial: Resource | null;
  onClose: () => void;
  onSave: (payload: ResourcePayload) => Promise<void>;
}

const emptyPayload = (): ResourcePayload => ({
  name: "",
  type: "ROOM",
  capacity: 1,
  location: "",
  status: "ACTIVE",
  availableFrom: "08:00",
  availableTo: "18:00",
});

export function ResourceModal({ open, title, initial, onClose, onSave }: Props) {
  const [form, setForm] = useState<ResourcePayload>(emptyPayload());
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!open) return;
    if (initial) {
      setForm({
        name: initial.name,
        type: initial.type,
        capacity: initial.capacity,
        location: initial.location,
        status: initial.status,
        availableFrom: initial.availableFrom,
        availableTo: initial.availableTo,
      });
    } else {
      setForm(emptyPayload());
    }
  }, [open, initial]);

  if (!open) return null;

  const submit = async () => {
    setSaving(true);
    try {
      await onSave(form);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="modal-backdrop" role="presentation" onClick={onClose}>
      <div className="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title" onClick={(e) => e.stopPropagation()}>
        <div className="modal__accent" aria-hidden />
        <div className="modal__head">
          <div>
            <p className="modal__eyebrow">Resource details</p>
            <h2 id="modal-title" className="modal__title">
              {title}
            </h2>
          </div>
          <button type="button" className="icon-btn" aria-label="Close" onClick={onClose}>
            ×
          </button>
        </div>
        <div className="modal__body">
          <div className="modal__grid">
            <div className="field field--full">
              <label className="field__label" htmlFor="m-name">
                Display name
              </label>
              <input
                id="m-name"
                className="input"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                maxLength={200}
              />
            </div>
            <div className="field">
              <label className="field__label" htmlFor="m-type">
                Type
              </label>
              <select
                id="m-type"
                className="input input--select"
                value={form.type}
                onChange={(e) => setForm({ ...form, type: e.target.value as ResourceType })}
              >
                <option value="ROOM">Room</option>
                <option value="LECTURE_HALL">Lecture hall</option>
                <option value="LAB">Lab</option>
                <option value="MEETING_ROOM">Meeting room</option>
                <option value="EQUIPMENT">Equipment</option>
              </select>
            </div>
            <div className="field">
              <label className="field__label" htmlFor="m-cap">
                Capacity
              </label>
              <input
                id="m-cap"
                className="input"
                type="number"
                min={1}
                value={form.capacity}
                onChange={(e) => setForm({ ...form, capacity: parseInt(e.target.value, 10) || 0 })}
              />
            </div>
            <div className="field field--full">
              <label className="field__label" htmlFor="m-loc">
                Location
              </label>
              <input
                id="m-loc"
                className="input"
                value={form.location}
                onChange={(e) => setForm({ ...form, location: e.target.value })}
                maxLength={300}
              />
            </div>
            <div className="field">
              <label className="field__label" htmlFor="m-st">
                Status
              </label>
              <select
                id="m-st"
                className="input input--select"
                value={form.status}
                onChange={(e) => setForm({ ...form, status: e.target.value as ResourceStatus })}
              >
                <option value="ACTIVE">Active</option>
                <option value="OUT_OF_SERVICE">Out of service</option>
              </select>
            </div>
            <div className="field">
              <label className="field__label" htmlFor="m-from">
                From (HH:mm)
              </label>
              <input id="m-from" className="input" value={form.availableFrom} onChange={(e) => setForm({ ...form, availableFrom: e.target.value })} />
            </div>
            <div className="field">
              <label className="field__label" htmlFor="m-to">
                To (HH:mm)
              </label>
              <input id="m-to" className="input" value={form.availableTo} onChange={(e) => setForm({ ...form, availableTo: e.target.value })} />
            </div>
          </div>
        </div>
        <div className="modal__foot">
          <button type="button" className="btn btn--ghost" onClick={onClose} disabled={saving}>
            Cancel
          </button>
          <button type="button" className="btn btn--accent" onClick={submit} disabled={saving}>
            {saving ? "Saving…" : "Save resource"}
          </button>
        </div>
      </div>
    </div>
  );
}
