/* eslint-disable react/prop-types */

export default function UsesGroup({ id, title, items }) {
  return (
    <section
      aria-labelledby={`uses-${id}-heading`}
      className={`uses-group uses-group-${id}`}
    >
      <h2 id={`uses-${id}-heading`}>{title}</h2>

      <div className="uses-items">
        {items.map((item) => (
          <article key={item.id} className="uses-item">
            <h3>{item.name}</h3>
            <p>{item.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
