import { Schedule } from "../../src/model/Schedule"

describe('Schedule 모델 테스트', () => {
  const weekWorkers = ['준팍', '도밥', '수아', '루루', '글로', '솔로스타', '우코', '슬링키', '참새', '도리', '고니',]
  const weekendWorkers = ['수아', '루루', '글로', '솔로스타', '우코', '슬링키', '참새', '도리', '준팍', '도밥', '고니']

  describe('getSchedule', () => {
    test('1월 근무 스케줄을 반환한다.', () => {
      const month = 1
      const startDay = '월'
      const newSchedule = new Schedule(month, startDay)

      const schedule = newSchedule.getSchedule(weekWorkers, weekendWorkers)

      expect(schedule.slice(0, 7)).toEqual(['수아', '준팍', '도밥', '수아', '루루', '루루', '글로'])
    })

    test('2월 근무 스케줄을 반환한다.', () => {
      const month = 2
      const startDay = '월'
      const newSchedule = new Schedule(month, startDay)

      const schedule = newSchedule.getSchedule(weekWorkers, weekendWorkers)

      expect(schedule.slice(0, 7)).toEqual(['준팍', '도밥', '수아', '루루', '글로', '수아', '루루'])
    })

    test('10월 근무 스케줄을 반환한다. (공휴일 -> 평일)', () => {
      const month = 10
      const startDay = '월'
      const newSchedule = new Schedule(month, startDay)

      const schedule = newSchedule.getSchedule(weekWorkers, weekendWorkers)

      expect(schedule.slice(0, 7)).toEqual(['준팍', '도밥', '수아', '루루', '글로', '루루', '글로'])
    })

    test('10월 근무 스케줄을 반환한다. (공휴일 -> 주말)', () => {
      const month = 10
      const startDay = '수'
      const newSchedule = new Schedule(month, startDay)

      const schedule = newSchedule.getSchedule(weekWorkers, weekendWorkers)

      expect(schedule.slice(0, 7)).toEqual(['준팍', '도밥', '수아', '루루', '글로', '수아', '루루'])
    })
  })
})