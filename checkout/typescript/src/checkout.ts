export class Checkout {
  scan(_item: string): void {
    throw new Error('Not implemented')
  }

  total(): number {
    throw new Error('Not implemented')
  }
}
