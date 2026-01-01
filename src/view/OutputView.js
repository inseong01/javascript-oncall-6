import { Console } from "@woowacourse/mission-utils";
import { PUBLIC_DAYS } from "../const/const.js";

export class OutputView {
  print(prompt) {
    return Console.print(prompt)
  }

  printSchedule(month, days, schedule) {
    for (let i = 0; i < schedule.length; i += 1) {

      if (PUBLIC_DAYS[month]?.includes(i + 1)) {
        this.print(`${month}월 ${i + 1}일 ${days[i]}(휴일) ${schedule[i]}`)
        continue
      }

      this.print(`${month}월 ${i + 1}일 ${days[i]} ${schedule[i]}`)
    }
  }
}