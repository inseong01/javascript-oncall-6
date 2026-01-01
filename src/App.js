import { Schedule } from "./model/Schedule.js";
import { Validator } from "./utility/Validator.js";
import { InputView } from "./view/InputView.js";
import { OutputView } from "./view/OutputView.js";

class App {
  #month

  #startDay

  #weekWorkers

  #weekendWorkers

  constructor() {
    this.input = new InputView()
    this.output = new OutputView()
  }

  async run() {
    await this.setMonthAndDay()

    await this.setWeekWorkers()

    await this.setWeekendWokers()

    this.showMonthlySchedule()
  }

  async setMonthAndDay() {
    while (true) {
      try {
        const res = await this.input.getInput('비상 근무를 배정할 월과 시작 요일을 입력하세요> ')
        const trimRes = res.split(',').map((value) => value.trim())

        Validator.validateMonthInput(trimRes[0])
        Validator.validateDayInput(trimRes[1])

        this.#month = trimRes[0]
        this.#startDay = trimRes[1]

        break;
      } catch (err) {
        this.output.print(err.message)
      }
    }
  }

  async setWeekWorkers() {
    while (true) {
      try {
        const res = await this.input.getInput('평일 비상 근무 순번대로 사원 닉네임을 입력하세요> ')

        Validator.validateWorkersInput(res)

        this.#weekWorkers = res.split(',').map((value) => value.trim())

        break;
      } catch (err) {
        this.output.print(err.message)
      }
    }

  }

  async setWeekendWokers() {
    while (true) {
      try {
        const res = await this.input.getInput('휴일 비상 근무 순번대로 사원 닉네임을 입력하세요> ')

        Validator.validateWorkersInput(res)

        this.#weekendWorkers = res.split(',').map((value) => value.trim())

        break;
      } catch (err) {
        this.output.print(err.message)
      }
    }

  }

  showMonthlySchedule() {
    const newSchedule = new Schedule(this.#month, this.#startDay)
    const days = newSchedule.getDays()
    const month = newSchedule.getMonth()
    const schedule = newSchedule.getSchedule(this.#weekWorkers, this.#weekendWorkers)

    this.output.printSchedule(month, days, schedule)
  }
}

export default App;
