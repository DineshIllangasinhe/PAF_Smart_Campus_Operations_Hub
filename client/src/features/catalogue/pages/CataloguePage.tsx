import { useCallback, useEffect, useState } from "react";
import {
  createResource,
  deleteResource,
  listResources,
  searchResources,
  updateResource,
} from "../../../shared/api/resourcesApi";
import type { Resource, ResourcePayload } from "../../../shared/types/resource";
import { FilterBar, type FilterValues } from "../components/FilterBar";
import { ResourceCard } from "../components/ResourceCard";
import { ResourceModal } from "../components/ResourceModal";
import { StatStrip } from "../components/StatStrip";

const emptyFilters = (): FilterValues => ({ type: "", capacity: "", location: "" });

export function CataloguePage() {
  const [resources, setResources] = useState<Resource[]>([]);
  const [filters, setFilters] = useState<FilterValues>(emptyFilters());
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState<{ msg: string; err: boolean } | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalTitle, setModalTitle] = useState("Add resource");
  const [editing, setEditing] = useState<Resource | null>(null);

  const showToast = useCallback((msg: string, err = false) => {
    setToast({ msg, err });
    setTimeout(() => setToast(null), 4500);
  }, []);

  const fetchList = useCallback(async () => {
    setLoading(true);
    try {
      const data = await listResources();
      setResources(data);
    } catch (e) {
      showToast(e instanceof Error ? e.message : "Load failed", true);
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  const fetchWithFilters = useCallback(async () => {
    setLoading(true);
    try {
      const hasFilter =
        Boolean(filters.type) || filters.capacity.trim().length > 0 || filters.location.trim().length > 0;
      if (!hasFilter) {
        setResources(await listResources());
        return;
      }
      const capRaw = filters.capacity.trim();
      const cap = capRaw ? parseInt(capRaw, 10) : undefined;
      const data = await searchResources({
        type: filters.type || undefined,
        capacity: cap && cap > 0 ? cap : undefined,
        location: filters.location.trim() || undefined,
      });
      setResources(data);
    } catch (e) {
      showToast(e instanceof Error ? e.message : "Load failed", true);
    } finally {
      setLoading(false);
    }
  }, [filters, showToast]);

  useEffect(() => {
    void fetchList();
  }, [fetchList]);

  const handleSearch = () => void fetchWithFilters();

  const handleReset = () => {
    setFilters(emptyFilters());
    void fetchList();
  };

  const openCreate = () => {
    setEditing(null);
    setModalTitle("Add resource");
    setModalOpen(true);
  };

  const openEdit = (r: Resource) => {
    setEditing(r);
    setModalTitle("Edit resource");
    setModalOpen(true);
  };

  const handleSave = async (payload: ResourcePayload) => {
    try {
      if (editing) {
        await updateResource(editing.id, payload);
        showToast("Resource updated");
      } else {
        await createResource(payload);
        showToast("Resource created");
      }
      setModalOpen(false);
      setEditing(null);
      await fetchWithFilters();
    } catch (e) {
      showToast(e instanceof Error ? e.message : "Save failed", true);
    }
  };

  const handleDelete = async (r: Resource) => {
    if (!confirm(`Delete “${r.name}”?`)) return;
    try {
      await deleteResource(r.id);
      showToast("Deleted");
      await fetchWithFilters();
    } catch (e) {
      showToast(e instanceof Error ? e.message : "Delete failed", true);
    }
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setModalOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <div className="bg-mesh" aria-hidden />
      <div className="bg-grid" aria-hidden />

      <header className="site-nav">
        <div className="site-nav__inner">
          <a href="/" className="logo">
            <span className="logo__mark" aria-hidden>
              <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
                <rect x="2" y="14" width="10" height="16" rx="1.5" fill="currentColor" opacity="0.9" />
                <rect x="14" y="8" width="10" height="22" rx="1.5" fill="currentColor" opacity="0.55" />
                <rect x="26" y="2" width="4" height="28" rx="1" fill="currentColor" opacity="0.35" />
              </svg>
            </span>
            <span className="logo__text">
              <span className="logo__name">Smart Campus</span>
              <span className="logo__tag">Operations Hub · IT3030</span>
            </span>
          </a>
          <nav className="site-nav__links" aria-label="Primary">
            <a href="#catalogue">Catalogue</a>
            <a href="/api/resources" target="_blank" rel="noreferrer">
              API JSON
            </a>
          </nav>
          <button type="button" className="btn btn--accent btn--nav" onClick={openCreate}>
            <span className="btn__plus">+</span> New resource
          </button>
        </div>
      </header>

      <section className="hero">
        <div className="hero__inner">
          <p className="hero__eyebrow">Module A · Facilities &amp; assets</p>
          <h1 className="hero__title">Campus spaces &amp; equipment in one catalogue.</h1>
          <p className="hero__lead">
            React + Vite client consuming the Spring Boot API. Filter, create, edit, and manage resources with validation
            aligned to IT3030 PAF 2026.
          </p>
          <div className="hero__actions">
            <a href="#catalogue" className="btn btn--accent btn--lg">
              Jump to catalogue
            </a>
            <button type="button" className="btn btn--outline btn--lg" onClick={openCreate}>
              Register a resource
            </button>
          </div>
        </div>
      </section>

      <StatStrip resources={resources} />

      <main id="catalogue" className="main-section">
        <div className="section-head">
          <h2 className="section-head__title">Resource catalogue</h2>
          <p className="section-head__sub">
            Module A — REST + MongoDB. Modules B–E are documented in Java package-info files under com.smartcampus.modules.
          </p>
        </div>

        <FilterBar
          values={filters}
          onChange={setFilters}
          onSearch={handleSearch}
          onReset={handleReset}
          onAdd={openCreate}
        />

        {loading && (
          <div className="loading-banner">
            <span className="spinner" aria-hidden />
            <span>Loading…</span>
          </div>
        )}

        {!loading && resources.length === 0 && (
          <div className="empty-state">
            <div className="empty-state__art" aria-hidden />
            <h3 className="empty-state__title">No resources</h3>
            <p className="empty-state__text">Adjust filters or add a resource to get started.</p>
            <button type="button" className="btn btn--accent" onClick={openCreate}>
              Add resource
            </button>
          </div>
        )}

        {!loading && resources.length > 0 && (
          <div className="resource-grid" role="list">
            {resources.map((r) => (
              <ResourceCard key={r.id} resource={r} onEdit={openEdit} onDelete={handleDelete} />
            ))}
          </div>
        )}
      </main>

      <footer className="site-footer">
        <div className="site-footer__inner">
          <span>PAF Smart Campus Operations Hub</span>
          <span className="site-footer__dot">·</span>
          <span>Spring Boot 3 + React (Vite)</span>
        </div>
      </footer>

      <ResourceModal
        open={modalOpen}
        title={modalTitle}
        initial={editing}
        onClose={() => {
          setModalOpen(false);
          setEditing(null);
        }}
        onSave={handleSave}
      />

      {toast && <div className={`toast ${toast.err ? "toast--err" : "toast--ok"}`}>{toast.msg}</div>}
    </>
  );
}
