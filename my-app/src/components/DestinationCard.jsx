function DestinationCard({ data }) {
  return (
    <div className="travel-card">

      <div className="card-img">
        <img src={data.image} alt={data.name} />

        <span className="tag">Trending</span>
        <span className="heart">*</span>

        <div className="card-title">
          <h3>{data.name}</h3>
          <p> {data.location}</p>
        </div>
      </div>

      <div className="card-content">
        <p className="desc">
          Beautiful destination with amazing views and experiences.
        </p>

        <div className="tags">
          <span>Beach</span>
          <span>Winter</span>
          <span>All-Season</span>
        </div>

        <div className="card-bottom">
          <span> {data.rating}</span>
          <span className="price">₹{data.price}</span>
        </div>
      </div>

    </div>
  );
}

export default DestinationCard;