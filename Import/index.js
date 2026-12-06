describe("TNS import", function () {
    beforeEach(TNSClearOutput);
    afterEach(TNSClearOutput);

    it("JSON files", function () {
        require("./ImportJSON");
        expect(TNSGetOutput()).toBe("testValue");
    });

    it("CommonJS", function () {
        require("./ImportCommonJS");
        expect(TNSGetOutput()).toBe("42");
    });
});
