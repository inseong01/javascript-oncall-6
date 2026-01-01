import { MissionUtils } from "@woowacourse/mission-utils";
import { EOL as LINE_SEPARATOR } from "os";

import { OutputView } from "../../src/view/OutputView"
import { getDay } from "../../src/utility/getDays";

const getLogSpy = () => {
  const logSpy = jest.spyOn(MissionUtils.Console, "print");
  logSpy.mockClear();

  return logSpy;
};

const getOutput = (logSpy) => {
  return [...logSpy.mock.calls].join(LINE_SEPARATOR);
};

const expectLogContains = (received, expectedLogs) => {
  expectedLogs.forEach((log) => {
    expect(received).toContain(log);
  });
};

describe('OutputView 뷰 테스트', () => {
  test('print 매서드는 인자를 전달하면 출력한다.', () => {
    // given
    const logSpy = getLogSpy()

    // when
    const output = new OutputView()
    output.print('123')

    // then
    const expected = [
      '123',
    ]

    expectLogContains(getOutput(logSpy), expected);
  })

  test('printSchedule 매서드는 인자를 전달하면 출력한다.', () => {
    // given
    const logSpy = getLogSpy()
    const month = 1
    const days = getDay(month, '월')
    const schedule = [
      '수아', '준팍', '도밥',
      '수아', '루루', '루루',
      '글로', '글로', '솔로스타',
      '우코', '슬링키', '참새',
      '솔로스타', '우코', '도리',
      '고니', '준팍', '도밥',
      '수아', '슬링키', '참새',
      '루루', '글로', '솔로스타',
      '우코', '슬링키', '도리',
      '준팍', '참새', '도리',
      '고니'
    ]

    // when
    const output = new OutputView()
    output.printSchedule(month, days, schedule)

    // then
    const expected = [
      '1월 1일 월(휴일) 수아',
      '1월 2일 화 준팍',
      '1월 3일 수 도밥',
      '1월 4일 목 수아',
      '1월 5일 금 루루',
      '1월 6일 토 루루',
      '1월 7일 일 글로',
      '1월 8일 월 글로',
      '1월 9일 화 솔로스타',
      '1월 10일 수 우코',
      '1월 11일 목 슬링키',
      '1월 12일 금 참새',
      '1월 13일 토 솔로스타',
      '1월 14일 일 우코',
      '1월 15일 월 도리',
      '1월 16일 화 고니',
      '1월 17일 수 준팍',
      '1월 18일 목 도밥',
      '1월 19일 금 수아',
      '1월 20일 토 슬링키',
      '1월 21일 일 참새',
      '1월 22일 월 루루',
      '1월 23일 화 글로',
      '1월 24일 수 솔로스타',
      '1월 25일 목 우코',
      '1월 26일 금 슬링키',
      '1월 27일 토 도리',
      '1월 28일 일 준팍',
      '1월 29일 월 참새',
      '1월 30일 화 도리',
      '1월 31일 수 고니',
    ]

    expectLogContains(getOutput(logSpy), expected);
  })
})