import { CalcService } from "./calc.service"

describe("CalcService", () => {
  it("should add two numbers", () => {
    const calc = new CalcService();
    const result = calc.add(4,5);
    expect(result).toBe(9);
  })
})