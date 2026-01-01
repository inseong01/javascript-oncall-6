import { DAYS } from "../const/const.js"


export class Validator {
  static validateWorkersInput(string) {
    string = string.trim()

    if (!string) {
      throw new Error("[ERROR] 유효하지 않은 입력 값입니다. 다시 입력해 주세요.")
    }

    const workers = string.split(',').map((worker) => worker.trim())

    if (workers.length < 5 || workers.length > 35) {
      throw new Error("[ERROR] 유효하지 않은 입력 값입니다. 다시 입력해 주세요.")
    }

    const isExceedNameLength = workers.some((worker) => worker.length > 5)
    if (isExceedNameLength) {
      throw new Error("[ERROR] 유효하지 않은 입력 값입니다. 다시 입력해 주세요.")
    }

    const hasSameName = new Set(workers).size !== workers.length
    if (hasSameName) {
      throw new Error("[ERROR] 유효하지 않은 입력 값입니다. 다시 입력해 주세요.")
    }
  }

  static validateDayInput(string) {
    string = string.trim()

    if (!string) {
      throw new Error("[ERROR] 유효하지 않은 입력 값입니다. 다시 입력해 주세요.")
    }


    if (!DAYS.includes(string)) {
      throw new Error("[ERROR] 유효하지 않은 입력 값입니다. 다시 입력해 주세요.")
    }
  }

  static validateMonthInput(string) {
    string = string.trim()

    if (!string) {
      throw new Error("[ERROR] 유효하지 않은 입력 값입니다. 다시 입력해 주세요.")
    }

    if (/\D/.test(string)) {
      throw new Error("[ERROR] 유효하지 않은 입력 값입니다. 다시 입력해 주세요.")
    }

    const month = Number(string)
    if (month < 1 || month > 12) {
      throw new Error("[ERROR] 유효하지 않은 입력 값입니다. 다시 입력해 주세요.")
    }
  }
}