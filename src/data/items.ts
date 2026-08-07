export type ItemType = 'Fruit' | 'Vegetable'

export interface GroceryItem {
  id: string
  type: ItemType
  name: string
  emoji: string
}

export const INITIAL_ITEMS: GroceryItem[] = [
  { id: 'apple', type: 'Fruit', name: 'Apple', emoji: '🍎' },
  { id: 'broccoli', type: 'Vegetable', name: 'Broccoli', emoji: '🥦' },
  { id: 'mushroom', type: 'Vegetable', name: 'Mushroom', emoji: '🍄' },
  { id: 'banana', type: 'Fruit', name: 'Banana', emoji: '🍌' },
  { id: 'tomato', type: 'Vegetable', name: 'Tomato', emoji: '🍅' },
  { id: 'orange', type: 'Fruit', name: 'Orange', emoji: '🍊' },
  { id: 'mango', type: 'Fruit', name: 'Mango', emoji: '🥭' },
  { id: 'pineapple', type: 'Fruit', name: 'Pineapple', emoji: '🍍' },
  { id: 'cucumber', type: 'Vegetable', name: 'Cucumber', emoji: '🥒' },
  { id: 'watermelon', type: 'Fruit', name: 'Watermelon', emoji: '🍉' },
  { id: 'carrot', type: 'Vegetable', name: 'Carrot', emoji: '🥕' },
]
