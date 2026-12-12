/* oxlint-disable class-methods-use-this -- allows simple first steps like `return 0` */
export class Game {
  roll(_pins: number): void {
    throw new Error('Not implemented')
  }

  score(): number {
    throw new Error('Not implemented')
  }
}
