import { useCallback, useEffect, useRef, useState } from 'react'
import type { GroceryItem, ItemType } from '../data/items'

export const AUTO_RETURN_DELAY = 5_000

type SortedItems = Record<ItemType, GroceryItem[]>

export function useAutoReturnList(initialItems: GroceryItem[]) {
  const [availableItems, setAvailableItems] = useState(initialItems)
  const [sortedItems, setSortedItems] = useState<SortedItems>({
    Fruit: [],
    Vegetable: [],
  })
  const timers = useRef(new Map<string, ReturnType<typeof setTimeout>>())

  const returnItem = useCallback((item: GroceryItem) => {
    const timer = timers.current.get(item.id)
    if (timer) clearTimeout(timer)
    timers.current.delete(item.id)

    setSortedItems((current) => ({
      ...current,
      [item.type]: current[item.type].filter(({ id }) => id !== item.id),
    }))
    setAvailableItems((current) =>
      current.some(({ id }) => id === item.id) ? current : [...current, item],
    )
  }, [])

  const sortItem = useCallback(
    (item: GroceryItem) => {
      setAvailableItems((current) => current.filter(({ id }) => id !== item.id))
      setSortedItems((current) => ({
        ...current,
        [item.type]: [...current[item.type], item],
      }))

      const timer = setTimeout(() => returnItem(item), AUTO_RETURN_DELAY)
      timers.current.set(item.id, timer)
    },
    [returnItem],
  )

  useEffect(() => {
    const activeTimers = timers.current
    return () => activeTimers.forEach(clearTimeout)
  }, [])

  return { availableItems, sortedItems, sortItem, returnItem }
}
