import { getDay } from "../../src/utility/getDays"

describe('GetDays 유틸리티 테스트', () => {
  test('1월 일요일 시작은 첫 주 일~토를 반환한다.', () => {
    const month = 1
    const day = '일'

    const days = getDay(month, day)

    expect(days.slice(0, 7)).toEqual(['일', '월', '화', '수', '목', '금', '토'])
  })

  test('1월 수요일 시작은 첫 주 수~화를 반환한다.', () => {
    const month = 1
    const day = '수'

    const days = getDay(month, day)

    expect(days.slice(0, 7)).toEqual(['수', '목', '금', '토', '일', '월', '화'])
  })
})