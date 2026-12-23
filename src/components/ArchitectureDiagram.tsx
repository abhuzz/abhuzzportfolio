import type { Architecture } from '../content/projects';

// A layered architecture diagram drawn from data: each layer is a panel with
// a number, a name and chips, joined to the next by an arrow. Plain HTML and
// CSS, so it wraps on phones, follows the theme and reads well to screen readers.
const ArchitectureDiagram = ({ architecture }: { architecture: Architecture }) => (
  <figure className="architecture">
    <figcaption className="architecture-summary">{architecture.summary}</figcaption>
    <ol className="architecture-layers">
      {architecture.layers.map((layer, index) => (
        <li key={layer.label} className={`architecture-layer tone-${layer.tone}`}>
          <div className="architecture-head">
            <span className="architecture-index" aria-hidden="true">{index + 1}</span>
            <div>
              <h3 className="architecture-label">{layer.label}</h3>
              {layer.note && <p className="architecture-note">{layer.note}</p>}
            </div>
          </div>
          <ul className="architecture-items">
            {layer.items.map(item => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </li>
      ))}
    </ol>
  </figure>
);

export default ArchitectureDiagram;
