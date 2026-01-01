import { Console } from "@woowacourse/mission-utils";

export class InputView {
  async getInput(prompt) {
    return await Console.readLineAsync(prompt)
  }
}