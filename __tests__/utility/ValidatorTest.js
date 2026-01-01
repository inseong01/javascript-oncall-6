import { Validator } from "../../src/utility/Validator"


describe('Validator 테스트', () => {
  describe('validateWorkersInput', () => {
    test('빈 칸을 입력하면 오류를 발생시킨다.', () => {
      function errorBox() {
        Validator.validateWorkersInput('')
      }
      expect(errorBox).toThrow('[ERROR]')
    })

    test('근무자가 5명 미만이면 오류를 발생시킨다.', () => {
      function errorBox() {
        Validator.validateWorkersInput('a, b, c')
      }
      expect(errorBox).toThrow('[ERROR]')
    })

    test('근무자가 35명 이상이면 오류를 발생한다.', () => {
      function errorBox() {
        Validator.validateWorkersInput('a, b, c, d, e, f, g, h, i, j, k, l, m, n, o, p, q, r, s, t, u, v, w, x, y, z, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20 ')
      }
      expect(errorBox).toThrow('[ERROR]')
    })

    test('근무자 이름이 5글자 이상이면 오류를 발생한다.', () => {
      function errorBox() {
        Validator.validateWorkersInput('1, 2, 33333333333, 4, 5, 6')
      }
      expect(errorBox).toThrow('[ERROR]')
    })

    test('근무자가 동일 이름을 가지고 있으면 오류를 발생한다.', () => {
      function errorBox() {
        Validator.validateWorkersInput('11, 22, 11, 33, 44, 55')
      }
      expect(errorBox).toThrow('[ERROR]')
    })
  })

  describe('validateDayInput', () => {
    test('빈 칸을 입력하면 오류를 발생시킨다.', () => {
      function errorBox() {
        Validator.validateDayInput('')
      }
      expect(errorBox).toThrow('[ERROR]')
    })

    test('요일 외 글자를 입력하면 오류를 발생시킨다.', () => {
      function errorBox() {
        Validator.validateDayInput('ㅁㄴㅇ')
      }
      expect(errorBox).toThrow('[ERROR]')
    })

    test('요일을 입력하면 오류가 발생하지 않는다.', () => {
      function errorBox() {
        Validator.validateDayInput('월')
      }
      expect(errorBox).not.toThrow('[ERROR]')
    })
  })

  describe('validateMonthInput', () => {
    test('빈 칸을 입력하면 오류를 발생시킨다.', () => {
      function errorBox() {
        Validator.validateMonthInput('')
      }
      expect(errorBox).toThrow('[ERROR]')
    })

    test('글자를 입력하면 오류가 발생한다.', () => {
      function errorBox() {
        Validator.validateMonthInput('ㅇㅁㄴ')
      }
      expect(errorBox).toThrow('[ERROR]')
    })

    test('1~12 (0) 외 숫자를 입력하면 오류가 발생한다.', () => {
      function errorBox() {
        Validator.validateMonthInput('0')
      }
      expect(errorBox).toThrow('[ERROR]')
    })

    test('1~12 (12) 사이 숫자를 입력하면 오류가 발생하지 않는다.', () => {
      function errorBox() {
        Validator.validateMonthInput('12')
      }
      expect(errorBox).not.toThrow('[ERROR]')
    })

    test('1~12 (1) 사이 숫자를 입력하면 오류가 발생하지 않는다.', () => {
      function errorBox() {
        Validator.validateMonthInput('1')
      }
      expect(errorBox).not.toThrow('[ERROR]')
    })
  })
})