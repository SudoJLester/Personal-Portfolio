import { useCallback, useMemo, useState, useTransition } from "react";
import FilterPills from "../components/FilterPills";
import Modal from "../components/Modal";
import { FALLBACK_IMAGE, galleryItems, HOBBIES, MUSIC } from "../data/galleryItems";
import withLogger from "../hoc/withLogger";

const ALL = "All";
const FILTERS = [ALL, HOBBIES, MUSIC];

// Swap to the local placeholder once, so a dead external link never loops.
function handleImageError(e) {
  const img = e.currentTarget;
  if (!img.src.endsWith(FALLBACK_IMAGE)) img.src = FALLBACK_IMAGE;
}

function GalleryCard({ item, onOpen }) {
  const { id, title, subtitle, image } = item;

  return (
    <li>
      <button type="button" className="gallery-card" onClick={() => onOpen(id)}>
        <img src={image} alt="" loading="lazy" referrerPolicy="no-referrer" onError={handleImageError} />
        <span className="gallery-caption">
          <span className="gallery-title">{title}</span>
          <span className="gallery-sub">{subtitle}</span>
        </span>
      </button>
    </li>
  );
}

function GallerySection({ id, title, items, gridClass, onOpen }) {
  if (!items.length) return null;

  return (
    <section className="section" aria-labelledby={id}>
      <h2 id={id}>{title}</h2>
      <ul className={`gallery-grid ${gridClass}`}>
        {items.map((item) => (
          <GalleryCard key={item.id} item={item} onOpen={onOpen} />
        ))}
      </ul>
    </section>
  );
}

function Gallery() {
  const [filter, setFilter] = useState(ALL);
  const [isPending, startTransition] = useTransition();
  const [openId, setOpenId] = useState(null);

  const { hobbies, albums } = useMemo(() => {
    const visible = filter === ALL ? galleryItems : galleryItems.filter((item) => item.group === filter);
    return {
      hobbies: visible.filter((item) => item.group === HOBBIES),
      albums: visible.filter((item) => item.group === MUSIC),
    };
  }, [filter]);

  const handleFilter = useCallback((next) => {
    startTransition(() => setFilter(next));
  }, []);

  const openItem = useCallback((id) => setOpenId(id), []);
  const closeItem = useCallback(() => setOpenId(null), []);
  const activeItem = galleryItems.find((item) => item.id === openId);

  return (
    <>
      <div className="page-intro">
        <h1>Gallery</h1>
        <p className="muted">What I make and listen to outside class. Select any picture for a larger view.</p>
      </div>

      <FilterPills label="Filter gallery" options={FILTERS} active={filter} onChange={handleFilter} />

      <div className={isPending ? "gallery-sections is-pending" : "gallery-sections"}>
        <GallerySection id="hobbies-heading" title="Creative pursuits" items={hobbies} gridClass="gallery-grid--wide" onOpen={openItem} />
        <GallerySection id="music-heading" title="Favorite music" items={albums} gridClass="gallery-grid--square" onOpen={openItem} />
      </div>

      {activeItem && (
        <Modal title={activeItem.title} onClose={closeItem}>
          <img className="modal-image" src={activeItem.image} alt={activeItem.alt} referrerPolicy="no-referrer" onError={handleImageError} />
          <p className="muted">{activeItem.subtitle}</p>
        </Modal>
      )}
    </>
  );
}

export default withLogger(Gallery, "Gallery");
