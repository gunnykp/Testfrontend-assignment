import type { GroceryItem, ItemType } from '../data/items'
import { ItemCard } from './ItemCard'

interface SortColumnProps {
  type: ItemType
  items: GroceryItem[]
  onReturn: (item: GroceryItem) => void
}

export function SortColumn({ type, items, onReturn }: SortColumnProps) {
  const isFruit = type === 'Fruit'

  return (
    <section className={`sort-column sort-column--${type.toLowerCase()}`}>
      <header className="sort-column__header">
        <span className="sort-column__icon" aria-hidden="true">
          {isFruit ? '🍓' : '🥬'}
        </span>
        <div>
          <p>{isFruit ? 'Sweet & juicy' : 'Fresh & green'}</p>
          <h2>{type}</h2>
        </div>
        <span className="sort-column__count" aria-label={`${items.length} items`}>
          {items.length}
        </span>
      </header>

      <div className="sort-column__body" aria-live="polite">
        {items.length === 0 ? (
          <div className="empty-state">
            <span aria-hidden="true">{isFruit ? '○' : '◇'}</span>
            <p>Waiting for {type.toLowerCase()}</p>
          </div>
        ) : (
          items.map((item) => (
            <ItemCard key={item.id} item={item} onClick={onReturn} isSorted />
          ))
        )}
      </div>
    </section>
  )
}
