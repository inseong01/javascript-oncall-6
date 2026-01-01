import { PUBLIC_DAYS } from "../const/const.js"
import { getDay } from "../utility/getDays.js"

export class Schedule {
  #weekWorkers

  #weekendWorkers

  #month

  #days

  constructor(month, startDay) {
    this.#month = Number(month)
    this.#days = getDay(this.#month, startDay)
  }

  getSchedule(weekWorkers, weekendWorkers) {
    this.#weekWorkers = weekWorkers
    this.#weekendWorkers = weekendWorkers

    const schedule = []
    let weekIdx = 0
    let weekendIdx = 0
    for (let i = 0; i < this.#days.length; i += 1) {
      // 공휴일 근무자 삽입
      if (PUBLIC_DAYS[this.#month]?.includes(i + 1)) {
        schedule.push(this.#weekendWorkers[weekendIdx % this.#weekendWorkers.length])
        weekendIdx += 1

        // 다음날(평일) 근무 방지
        if (this.#days[i + 1] !== '토' && this.#days[i + 1] !== '일') {
          if (this.#weekWorkers[weekIdx] === schedule.at(-1)) {
            weekIdx += 1
          }
        }

        continue
      }

      // 주말 근무자 삽입
      if (this.#days[i] === '토' || this.#days[i] === '일') {
        schedule.push(this.#weekendWorkers[weekendIdx % this.#weekendWorkers.length])
        weekendIdx += 1

        // 휴일 근무 2번 방지
        if (this.#weekendWorkers[weekendIdx] === schedule.at(-1)) {
          weekendIdx += 1
        }

        continue;
      }

      // 평일 근무자 삽입
      schedule.push(this.#weekWorkers[weekIdx % this.#weekWorkers.length])
      weekIdx += 1

      // 평일 근무 2번 방지
      if (this.#weekWorkers[weekIdx] === schedule.at(-1)) {
        weekIdx += 1
      }
    }

    return schedule
  }

  getDays() {
    return this.#days
  }

  getMonth() {
    return Number(this.#month)
  }
}