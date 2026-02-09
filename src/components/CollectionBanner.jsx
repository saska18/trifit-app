import "../styles/collection.css";
import collectionImg from "../assets/running.jpg";

function CollectionBanner() {
  return (
    <section
      className="collection-banner"
      style={{ backgroundImage: `url(${collectionImg})` }}
    >
      <div className="collection-content">
        <h2>New Collection</h2>
      </div>
    </section>
  );
}

export default CollectionBanner;
