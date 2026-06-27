export default function CheckCard({ title, image, description }) {
  return (
    <div className="card card--check">
      <span className="card__badge card__badge--check">檢測</span>
      {image && (
        <img
          src={`/images/${image}`}
          alt={title}
          className="card__image"
          onError={(e) => {
            e.target.style.display = 'none'
          }}
        />
      )}
      <div className="card__body">
        <h3 className="card__title">{title}</h3>
        <p className="card__description">{description}</p>
      </div>
    </div>
  )
}
