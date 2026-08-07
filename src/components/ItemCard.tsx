import type { GroceryItem } from '../data/items'

interface ItemCardProps {
  item: GroceryItem
  onClick: (item: GroceryItem) => void
  isSorted?: boolean
}

export function ItemCard({ item, onClick, isSorted = false }: ItemCardProps) {
  const action = isSorted ? 'Return' : `Move to ${item.type}`

  return (
    <button
      className={`item-card item-card--${item.type.toLowerCase()} ${
        isSorted ? 'item-card--sorted' : ''
      }`}
      type="button"
      onClick={() => onClick(item)}
      aria-label={`${action}: ${item.name}`}
    >
      <span className="item-card__emoji" aria-hidden="true">
        {item.emoji}
      </span>
      <span className="item-card__details">
        <strong>{item.name}</strong>
        <small>{isSorted ? 'Click to return' : item.type}</small>
      </span>
      <span className="item-card__arrow" aria-hidden="true">
        {isSorted ? '↩' : '→'}
      </span>
      {isSorted && <span className="item-card__timer" />}
    </button>
  )
}
