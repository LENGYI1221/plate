import type { ReactNode } from "react";

interface EntityListProps<T> {
  readonly items: T[];
  readonly getKey: (item: T) => string;
  readonly renderTitle: (item: T) => string;
  readonly renderMeta: (item: T) => ReactNode;
  readonly renderBadge?: (item: T) => ReactNode;
}

export function EntityList<T>({
  items,
  getKey,
  renderTitle,
  renderMeta,
  renderBadge
}: EntityListProps<T>) {
  return (
    <div className="entity-list">
      {items.map((item) => (
        <article key={getKey(item)} className="entity-row">
          <div>
            <h3>{renderTitle(item)}</h3>
            <div className="entity-row__meta">{renderMeta(item)}</div>
          </div>
          {renderBadge ? <div>{renderBadge(item)}</div> : null}
        </article>
      ))}
    </div>
  );
}
