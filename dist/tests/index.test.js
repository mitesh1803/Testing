import { describe, it, expect } from "vitest";
import { sum } from "../index.js";
describe('sum', () => {
    it("should be able to add two positive numbers", () => {
        const ans = sum(2, 3);
        expect(ans).toBe(5);
    }),
        it("shoudl be able to add two negative numbers", () => {
            const ans = sum(-2, -3);
            expect(ans).toBe(-5);
        }),
        it("should be able to add two 0s", () => {
            const ans = sum(0, 0);
            expect(ans).toBe(0);
        });
});
//# sourceMappingURL=index.test.js.map