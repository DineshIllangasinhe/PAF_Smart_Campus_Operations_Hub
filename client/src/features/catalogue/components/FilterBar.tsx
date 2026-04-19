import type { ResourceType } from "../../../shared/types/resource";

export interface FilterValues {
  type: "" | ResourceType;
  capacity: string;
  location: string;
}

interface Props {
  values: FilterValues;
  onChange: (v: FilterValues) => void;
  onSearch: () => void;
  onReset: () => void;
  onAdd: () => void;
}

export function FilterBar({ values, onChange, onSearch, onReset, onAdd }: Props) {
  return (
    <div className="search-panel">
      <div className="search-panel__fields">
        <div className="field">
          <label className="field__label" htmlFor="filter-type">
            Type
          </label>
          <select
            id="filter-type"
            className="input input--select"
            value={values.type}
            onChange={(e) => onChange({ ...values, type: e.target.value as FilterValues["type"] })}
          >
            <option value="">All types</option>
            <option value="ROOM">Room</option>
            <option value="LECTURE_HALL">Lecture hall</option>
            <option value="LAB">Lab</option>
            <option value="MEETING_ROOM">Meeting room</option>
            <option value="EQUIPMENT">Equipment</option>
          </select>
        </div>
        <div className="field">
          <label className="field__label" htmlFor="filter-capacity">
            Min capacity
          </label>
          <input
            id="filter-capacity"
            className="input"
            type="number"
            min={1}
            placeholder="e.g. 50"
            value={values.capacity}
            onChange={(e) => onChange({ ...values, capacity: e.target.value })}
          />
        </div>
        <div className="field field--grow">
          <label className="field__label" htmlFor="filter-location">
            Location
          </label>
          <input
            id="filter-location"
            className="input"
            type="text"
            placeholder="Building, floor…"
            value={values.location}
            onChange={(e) => onChange({ ...values, location: e.target.value })}
          />
        </div>
        <div className="search-panel__actions">
          <button type="button" className="btn btn--accent" onClick={onSearch}>
            Apply filters
          </button>
          <button type="button" className="btn btn--ghost" onClick={onReset}>
            Reset
          </button>
          <button type="button" className="btn btn--accent" onClick={onAdd}>
            + New
          </button>
        </div>
      </div>
    </div>
  );
}
