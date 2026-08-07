import { ItemCard } from './components/ItemCard'
import { SortColumn } from './components/SortColumn'
import { INITIAL_ITEMS } from './data/items'
import { useAutoReturnList } from './hooks/useAutoReturnList'
import './App.css'

function App() {
  const { availableItems, sortedItems, sortItem, returnItem } =
    useAutoReturnList(INITIAL_ITEMS)

  return (
    <main>
      <header className="hero">
        <p className="eyebrow"><span /> Interactive sorting</p>
        <h1>Fresh <em>Sort</em></h1>
        <p className="hero__description">
          Pick an item and watch it find its place. It will wander back home
          after five seconds.
        </p>
        <div className="legend" aria-label="How it works">
          <span><b>1</b> Pick an item</span>
          <i>→</i>
          <span><b>2</b> Auto sorts</span>
          <i>→</i>
          <span><b>3</b> Returns in 5s</span>
        </div>
      </header>

      <div className="board">
        <section className="pantry">
          <header className="pantry__header">
            <div>
              <p>Your basket</p>
              <h2>All items</h2>
            </div>
            <span>{availableItems.length} left</span>
          </header>

          <div className="pantry__list" aria-live="polite">
            {availableItems.length === 0 ? (
              <div className="basket-empty">
                <span aria-hidden="true">✓</span>
                <h3>Basket cleared!</h3>
                <p>Items will return shortly.</p>
              </div>
            ) : (
              availableItems.map((item) => (
                <ItemCard key={item.id} item={item} onClick={sortItem} />
              ))
            )}
          </div>
        </section>

        <div className="destinations">
          <SortColumn type="Fruit" items={sortedItems.Fruit} onReturn={returnItem} />
          <SortColumn
            type="Vegetable"
            items={sortedItems.Vegetable}
            onReturn={returnItem}
          />
        </div>
      </div>

      <footer>Made fresh · Items always find their way home</footer>
    </main>
  )
}

export default App
