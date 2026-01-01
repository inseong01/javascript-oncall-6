import { DAYS, MONTH_DAYS } from "../const/const.js"

export function getDay(month, startDay) {
  const startDayIdx = DAYS.findIndex((day) => day === startDay)
  const monthDays = MONTH_DAYS[month - 1]

  const days = []
  let dayIdx = startDayIdx
  for (let i = 0; i < monthDays; i += 1) {
    days.push(DAYS[dayIdx])
    dayIdx = (dayIdx + 1) % 7
  }

  return days
}