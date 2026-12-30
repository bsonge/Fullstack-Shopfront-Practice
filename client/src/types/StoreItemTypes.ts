export interface StoreItem {
  id: string
  title: string
  amountStocked: number
  price: number
}

export interface GameItem extends StoreItem {
  // custom properties here if needed
}