import { Game } from 'chess-fetcher'
import { describe, expect, test } from 'vitest'
import {
  twoBishopMate,
  twoKnightMate,
  fourKnightMate,
  fourKnightCubeMate,
  sixKnightRectangleMate,
  bishopAndKnightMate,
  singleBishopMate,
  singleKnightMate,
} from '../js/goals/game-checks'

describe('single knight mate', () => {
  test.each([
    ['white', { color: 'w' }, '8/8/8/8/8/8/p1N5/k1K5 b - - 0 1'],
    ['black', { color: 'b' }, 'K1k5/P1n5/8/8/8/8/8/8 w - - 0 1'],
  ])('test FEN: %p %p', (winner, expected, fen) => {
    expect(
      singleKnightMate(
        {
          result: {
            via: 'checkmate',
            winner: winner,
          },
        } as Game,
        fen
      )
    ).toStrictEqual([expected])
  })
})

describe('single bishop mate', () => {
  test.each([
    ['white', { color: 'w' }, '8/8/8/4B3/8/8/p7/k1K5 b - - 0 1'],
    ['black', { color: 'b' }, 'K1k5/P7/8/8/4b3/8/8/8 w - - 0 1'],
  ])('test FEN: %p %p', (winner, expected, fen) => {
    expect(
      singleBishopMate(
        {
          result: {
            via: 'checkmate',
            winner: winner,
          },
        } as Game,
        fen
      )
    ).toStrictEqual([expected])
  })
})

describe('2-bishop mate', () => {
  test.each([
    ['white', { color: 'w' }, 'k7/8/1K6/3BB3/8/8/8/8 b - - 0 1'],
    ['black', { color: 'b' }, '8/8/8/4b3/4b3/1k6/8/K7 w - - 0 1'],

    ['white', { color: 'w' }, 'k7/8/1K6/3BB3/8/8/8/5q2 b - - 0 1'],
    ['black', { color: 'b' }, '8/1P6/8/4b3/4b3/1k6/8/K7 w - - 0 1'],
  ])('test FEN: %p %p', (winner, expected, fen) => {
    expect(
      twoBishopMate(
        {
          result: {
            via: 'checkmate',
            winner: winner,
          },
        } as Game,
        fen
      )
    ).toStrictEqual([expected])
  })
})

describe('not 2-bishop mate', () => {
  test.each([
    ['white', 'k7/8/1KBB4/8/8/8/6P1/8 b - - 0 1'], // has an extra pawn
    ['black', 'K7/8/1kbb4/8/8/8/6p1/8 w - - 0 1'], // has an extra pawn
  ])('test FEN: %p %p', (winner, fen) => {
    expect(
      twoBishopMate(
        {
          result: {
            via: 'checkmate',
            winner: winner,
          },
        } as Game,
        fen
      )
    ).toStrictEqual([])
  })

  test('game did not end in checkmate', () => {
    expect(twoBishopMate({ result: { outcome: 'draw' } } as Game, '8/1P6/8/4b3/4b3/1k6/8/K7 w - - 0 1')).toStrictEqual([])
  })
})

describe('2-knight mate', () => {
  test.each([
    ['white', { color: 'w' }, 'k7/2K5/1NN5/8/8/8/8/8 b - - 0 1'],
    ['black', { color: 'b' }, '8/8/8/8/8/1nn5/2k5/K7 w - - 0 1'],

    // opponent has other pieces
    ['white', { color: 'w' }, 'k7/2K5/1NN5/7p/8/8/8/8 b - - 0 1'],
    ['black', { color: 'b' }, '8/8/8/8/7P/1nn5/2k5/K7 w - - 0 1'],
  ])('test FEN: %p %p', (winner, expected, fen) => {
    expect(
      twoKnightMate(
        {
          result: {
            via: 'checkmate',
            winner: winner,
          },
        } as Game,
        fen
      )
    ).toStrictEqual([expected])
  })
})

describe('not 2-knight mate', () => {
  test.each([
    ['white', 'k7/2K5/1NN5/8/8/8/6P1/8 b - - 0 1'], // has an extra pawn
    ['black', '8/1p6/8/8/8/1nn5/2k5/K7 w - - 0 1'], // has an extra pawn
    ['white', 'k7/2K5/1NN5/8/8/8/3N4/8 b - - 0 1'], // has a third knight
    ['black', 'k7/2K5/1NN5/8/8/8/8/8 b - - 0 1'], // wrong side won
  ])('test FEN: %p %p', (winner, fen) => {
    expect(
      twoKnightMate(
        {
          result: {
            via: 'checkmate',
            winner: winner,
          },
        } as Game,
        fen
      )
    ).toStrictEqual([])
  })

  test('game did not end in checkmate', () => {
    expect(twoKnightMate({ result: { outcome: 'draw' } } as Game, 'k7/2K5/1NN5/8/8/8/8/8 b - - 0 1')).toStrictEqual([])
  })
})

describe('test 4-knight mate', () => {
  test.each([
    ['white', [{ color: 'w' }], '8/8/8/6K1/4NN2/3NN3/8/4k3 w - - 16 91'],
    ['black', [{ color: 'b' }], '8/8/8/6k1/4nn2/3nn3/8/4K3 w - - 16 91'],
  ])('test FEN: %p %p', (winner, result, fen) => {
    expect(fourKnightMate({ result: { via: 'checkmate', winner } } as Game, fen)).toStrictEqual(result)
    expect(fourKnightCubeMate({ result: { via: 'checkmate', winner } } as Game, fen)).toStrictEqual([])
    expect(sixKnightRectangleMate({ result: { via: 'checkmate', winner } } as Game, fen)).toStrictEqual([])

    expect(fourKnightMate({ result: { outcome: 'draw' } } as Game, fen)).toStrictEqual([])
  })
})

describe('test 4-knight cube mate', () => {
  test.each([
    ['white', [{ color: 'w' }], 'k7/8/1NN5/1NN5/8/8/8/K7 b - - 0 1'],
    ['black', [{ color: 'b' }], 'K7/8/1nn5/1nn5/8/8/8/k7 w - - 0 1'],
  ])('test FEN: %p %p', (winner, result, fen) => {
    expect(fourKnightMate({ result: { via: 'checkmate', winner } } as Game, fen)).toStrictEqual(result)
    expect(fourKnightCubeMate({ result: { via: 'checkmate', winner } } as Game, fen)).toStrictEqual(result)

    expect(sixKnightRectangleMate({ result: { via: 'checkmate', winner } } as Game, fen)).toStrictEqual([])

    expect(fourKnightMate({ result: { outcome: 'draw' } } as Game, fen)).toStrictEqual([])
    expect(fourKnightCubeMate({ result: { outcome: 'draw' } } as Game, fen)).toStrictEqual([])
  })
})

describe('test not 4-knight cube mate', () => {
  test.each([
    // white has an extra piece besides the 4 knights
    'k7/8/1NN5/1NN5/8/8/4Q3/K7 w - - 0 1',
  ])('test FEN: %p %p', (fen) => {
    expect(fourKnightMate({ result: { via: 'checkmate' } } as Game, fen)).toStrictEqual([])
    expect(fourKnightCubeMate({ result: { via: 'checkmate' } } as Game, fen)).toStrictEqual([])
    expect(sixKnightRectangleMate({ result: { via: 'checkmate' } } as Game, fen)).toStrictEqual([])
  })
})

describe('test 6-knight rectangle mate', () => {
  test.each([
    // 3x2
    ['white', [{ color: 'w' }], '3k4/8/2NNN3/2NNN3/8/8/8/3K4 w - - 0 1'],
    ['black', [{ color: 'b' }], '3K4/8/2nnn3/2nnn3/8/8/8/3k4 w - - 0 1'],

    // 2x3
    ['white', [{ color: 'w' }], '8/8/4NN2/4NN1k/4NN2/8/8/3K4 w - - 0 1'],
    ['black', [{ color: 'b' }], '8/8/4nn2/4nn1K/4nn2/8/8/3k4 w - - 0 1'],
  ])('test FEN: %p %p', (winner, result, fen) => {
    expect(fourKnightMate({ result: { via: 'checkmate', winner } } as Game, fen)).toStrictEqual([])
    expect(fourKnightCubeMate({ result: { via: 'checkmate', winner } } as Game, fen)).toStrictEqual([])
    expect(sixKnightRectangleMate({ result: { via: 'checkmate', winner } } as Game, fen)).toStrictEqual(result)

    expect(sixKnightRectangleMate({ result: { outcome: 'draw' } } as Game, fen)).toStrictEqual([])
  })
})

describe('test not 6-knight rectangle mate', () => {
  test.each([
    // white has an extra piece
    '3k4/8/2NNN3/2NNN3/8/3Q4/8/3K4 w - - 0 1',

    // https://lichess.org/hNHKL89Z
    '8/8/8/3K4/1NNNNN2/3Nk3/8/8 b - - 35 105',
  ])('test FEN: %p %p', (fen) => {
    expect(fourKnightMate({ result: { via: 'checkmate' } } as Game, fen)).toStrictEqual([])
    expect(fourKnightCubeMate({ result: { via: 'checkmate' } } as Game, fen)).toStrictEqual([])
    expect(sixKnightRectangleMate({ result: { via: 'checkmate' } } as Game, fen)).toStrictEqual([])
  })
})

describe('test bishop+knight mate', () => {
  test.each([
    [[{ color: 'w' }], 'k7/3N4/1KB5/8/8/8/8/8 b - - 0 1'],
    [[{ color: 'b' }], 'K7/3n4/1kb5/8/8/8/8/8 w - - 0 1'],
  ])('test FEN: %p %p', (result, fen) => {
    expect(bishopAndKnightMate({ result: { via: 'checkmate' } } as Game, fen)).toStrictEqual(result)
    expect(bishopAndKnightMate({ result: { outcome: 'draw' } } as Game, fen)).toStrictEqual([])
  })
})

describe('test not bishop+knight mate', () => {
  test.each([
    // white has an extra piece
    'k7/3N4/1KB5/8/8/6P1/8/8 w - - 0 1',
  ])('test FEN: %p %p', (fen) => {
    expect(bishopAndKnightMate({ result: { via: 'checkmate' } } as Game, fen)).toStrictEqual([])
    expect(bishopAndKnightMate({ result: { outcome: 'draw' } } as Game, fen)).toStrictEqual([])
  })
})
