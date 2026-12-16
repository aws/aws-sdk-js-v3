import type { AttributeValue } from "@aws-sdk/client-dynamodb";
import { describe, expect, test as it } from "vitest";

import { convertToAttr } from "./convertToAttr";
import type { marshallOptions } from "./marshall";
import type { NativeAttributeValue } from "./models";
import { NumberValue } from "./NumberValue";

describe("convertToAttr", () => {
  describe("null", () => {
    [true, false].forEach((convertClassInstanceToMap) => {
      it(`returns for null`, () => {
        expect(convertToAttr(null, { convertClassInstanceToMap })).toEqual({ NULL: true });
      });
    });
  });

  describe("boolean", () => {
    [true, false].forEach((convertClassInstanceToMap) => {
      [true, false].forEach((isClassInstance) => {
        [true, false].forEach((boolValue) => {
          const bool = isClassInstance ? new Boolean(boolValue) : boolValue;
          it(`returns for boolean: ${bool}`, () => {
            expect(convertToAttr(bool, { convertClassInstanceToMap })).toEqual({ BOOL: bool.valueOf() });
          });
        });
      });
    });
  });

  describe("number", () => {
    [true, false].forEach((convertClassInstanceToMap) => {
      [true, false].forEach((isClassInstance) => {
        [1, Number.MAX_SAFE_INTEGER, Number.MIN_SAFE_INTEGER].forEach((numValue) => {
          const num = isClassInstance ? new Number(numValue) : numValue;
          it(`returns for number (integer): ${num}`, () => {
            expect(convertToAttr(num, { convertClassInstanceToMap })).toEqual({ N: num.toString() });
          });
        });

        [1.01, Math.PI, Math.E, Number.MIN_VALUE, Number.EPSILON].forEach((numValue) => {
          const num = isClassInstance ? new Number(numValue) : numValue;
          it(`returns for number (floating point): ${num}`, () => {
            expect(convertToAttr(num, { convertClassInstanceToMap })).toEqual({ N: num.toString() });
          });
        });

        [Number.NaN, Number.POSITIVE_INFINITY, Number.NEGATIVE_INFINITY].forEach((numValue) => {
          const num = isClassInstance ? new Number(numValue) : numValue;
          it(`throws for number (special numeric value): ${num}`, () => {
            expect(() => {
              convertToAttr(num, { convertClassInstanceToMap });
            }).toThrowError(`Special numeric value ${num.toString()} is not allowed`);
          });
        });

        [Number.MAX_SAFE_INTEGER + 1, Number.MAX_VALUE].forEach((numValue) => {
          const num = isClassInstance ? new Number(numValue) : numValue;
          it(`throws for number greater than Number.MAX_SAFE_INTEGER: ${num}`, () => {
            const errorPrefix = `Number ${num.toString()} is greater than Number.MAX_SAFE_INTEGER.`;

            expect(() => {
              convertToAttr(num, { convertClassInstanceToMap });
            }).toThrowError(`${errorPrefix} Use NumberValue from @aws-sdk/lib-dynamodb.`);

            const BigIntConstructor = BigInt;
            (BigInt as any) = undefined;
            expect(() => {
              convertToAttr(num, { convertClassInstanceToMap });
            }).toThrowError(`${errorPrefix} Use NumberValue from @aws-sdk/lib-dynamodb.`);
            BigInt = BigIntConstructor;
          });
        });

        [Number.MIN_SAFE_INTEGER - 1].forEach((numValue) => {
          const num = isClassInstance ? new Number(numValue) : numValue;
          it(`throws for number lesser than Number.MIN_SAFE_INTEGER: ${num}`, () => {
            const errorPrefix = `Number ${num.toString()} is lesser than Number.MIN_SAFE_INTEGER.`;

            expect(() => {
              convertToAttr(num, { convertClassInstanceToMap });
            }).toThrowError(`${errorPrefix} Use NumberValue from @aws-sdk/lib-dynamodb.`);

            const BigIntConstructor = BigInt;
            (BigInt as any) = undefined;
            expect(() => {
              convertToAttr(num, { convertClassInstanceToMap });
            }).toThrowError(`${errorPrefix} Use NumberValue from @aws-sdk/lib-dynamodb.`);
            BigInt = BigIntConstructor;
          });
        });
      });
    });
  });

  describe("bigint", () => {
    [true, false].forEach((convertClassInstanceToMap) => {
      const maxSafe = BigInt(Number.MAX_SAFE_INTEGER);
      [
        1n,
        maxSafe * 2n,
        maxSafe * -2n,
        BigInt(Number.MAX_VALUE),
        BigInt("0x1fffffffffffff"),
        BigInt("0b11111111111111111111111111111111111111111111111111111"),
      ].forEach((num) => {
        it(`returns for bigint: ${num}`, () => {
          expect(convertToAttr(num, { convertClassInstanceToMap })).toEqual({ N: num.toString() });
        });
      });
    });
  });

  describe("NumberValue", () => {
    [true, false].forEach((convertClassInstanceToMap) => {
      const maxSafe = BigInt(Number.MAX_SAFE_INTEGER);
      [
        1n,
        maxSafe * 2n,
        maxSafe * -2n,
        BigInt(Number.MAX_VALUE),
        BigInt("0x1fffffffffffff"),
        BigInt("0b11111111111111111111111111111111111111111111111111111"),
      ].forEach((num) => {
        it(`returns for NumberValue: ${num}`, () => {
          expect(convertToAttr(NumberValue.from(num), { convertClassInstanceToMap })).toEqual({ N: num.toString() });
        });
      });
    });
  });

  describe("binary", () => {
    [true, false].forEach((convertClassInstanceToMap) => {
      const buffer = new ArrayBuffer(64);
      const arr = [...Array(64).keys()];
      const addPointOne = (num: number) => num + 0.1;

      [
        buffer,
        new Blob([new Uint8Array(buffer)]),
        Buffer.from(buffer),
        new DataView(buffer),
        new Int8Array(arr),
        new Uint8Array(arr),
        new Uint8ClampedArray(arr),
        new Int16Array(arr),
        new Uint16Array(arr),
        new Int32Array(arr),
        new Uint32Array(arr),
        new Float32Array(arr.map(addPointOne)),
        new Float64Array(arr.map(addPointOne)),
        new BigInt64Array(arr.map(BigInt)),
        new BigUint64Array(arr.map(BigInt)),
      ].forEach((data) => {
        it(`returns for binary: ${data.constructor.name}`, () => {
          expect(convertToAttr(data, { convertClassInstanceToMap })).toEqual({ B: data });
        });
      });

      it("returns null for Binary when options.convertEmptyValues=true", () => {
        expect(convertToAttr(new Uint8Array(), { convertClassInstanceToMap, convertEmptyValues: true })).toEqual({
          NULL: true,
        });
      });
    });
  });

  describe("list", () => {
    const arr = [...Array(4).keys()];
    const uint8Arr = new Uint32Array(arr);
    const biguintArr = new BigUint64Array(arr.map(BigInt));

    (
      [
        {
          input: [null, false],
          output: [{ NULL: true }, { BOOL: false }],
        },
        {
          input: [1.01, BigInt(9007199254740996), "one"],
          output: [{ N: "1.01" }, { N: "9007199254740996" }, { S: "one" }],
        },
        {
          input: [uint8Arr, biguintArr],
          output: [{ B: uint8Arr }, { B: biguintArr }],
        },
        {
          input: [
            { nullKey: null, boolKey: false },
            { stringKey: "one", numberKey: 1.01, bigintKey: BigInt(9007199254740996) },
          ],
          output: [
            { M: { nullKey: { NULL: true }, boolKey: { BOOL: false } } },
            { M: { stringKey: { S: "one" }, numberKey: { N: "1.01" }, bigintKey: { N: "9007199254740996" } } },
          ],
        },
        {
          input: [
            new Set([1, 2, 3]),
            new Set([BigInt(9007199254740996), BigInt(-9007199254740996)]),
            new Set([uint8Arr, biguintArr]),
            new Set(["one", "two", "three"]),
          ],
          output: [
            { NS: ["1", "2", "3"] },
            { NS: ["9007199254740996", "-9007199254740996"] },
            { BS: [uint8Arr, biguintArr] },
            { SS: ["one", "two", "three"] },
          ],
        },
      ] as { input: NativeAttributeValue[]; output: AttributeValue[] }[]
    ).forEach(({ input, output }) => {
      it(`testing list: ${input}`, () => {
        expect(convertToAttr(input)).toEqual({ L: output });
      });
    });

    it(`testing list with options.convertEmptyValues=true`, () => {
      const input = ["", new Uint8Array(), new Set([])];
      expect(convertToAttr(input, { convertEmptyValues: true })).toEqual({
        L: [{ NULL: true }, { NULL: true }, { NULL: true }],
      });
    });

    describe(`testing list with options.removeUndefinedValues`, () => {
      describe("throws error", () => {
        const testErrorListWithUndefinedValues = (options?: marshallOptions) => {
          expect(() => {
            convertToAttr(["defined", undefined], options);
          }).toThrowError(`Pass options.removeUndefinedValues=true to remove undefined values from map/array/set.`);
        };

        [undefined, {}, { convertEmptyValues: false }].forEach((options) => {
          it(`when options=${options}`, () => {
            testErrorListWithUndefinedValues(options);
          });
        });
      });

      it(`returns when options.removeUndefinedValues=true`, () => {
        expect(convertToAttr(["defined", undefined], { removeUndefinedValues: true })).toEqual({
          L: [{ S: "defined" }],
        });
        expect(convertToAttr([undefined, "defined", undefined], { removeUndefinedValues: true })).toEqual({
          L: [{ S: "defined" }],
        });
      });
    });
  });

  describe("set", () => {
    it("number set", () => {
      const set = new Set([1, 2, 3]);
      expect(convertToAttr(set)).toEqual({ NS: Array.from(set).map((num) => num.toString()) });
    });

    it("bigint set", () => {
      const bigNum = BigInt(Number.MAX_SAFE_INTEGER) + 2n;
      const set = new Set([bigNum, -bigNum]);
      expect(convertToAttr(set)).toEqual({ NS: Array.from(set).map((num) => num.toString()) });
    });

    it("binary set", () => {
      const set = new Set([new ArrayBuffer(4), new ArrayBuffer(8), new ArrayBuffer(16)]);
      expect(convertToAttr(set)).toEqual({ BS: Array.from(set) });
    });

    it("preserves supported binary types without changing their values", () => {
      const bytes = new Uint8Array([1]);
      const buffer = new ArrayBuffer(2);
      const result = convertToAttr(new Set([bytes, buffer]));

      expect(result).toEqual({ BS: [bytes, buffer] });
      expect((result as { BS: Uint8Array[] }).BS[0]).toBe(bytes);
      expect((result as { BS: Uint8Array[] }).BS[1]).toBe(buffer);
    });

    it("keeps existing string-to-binary conversion in a binary-first Set", () => {
      const bytes = new Uint8Array([1]);

      expect(convertToAttr(new Set<any>([bytes, "x"]))).toEqual({ BS: [bytes, "x"] });
    });

    it("string set", () => {
      const set = new Set(["one", "two", "three"]);
      expect(convertToAttr(set)).toEqual({ SS: Array.from(set) });
    });

    it("keeps numeric text in number-first Sets", () => {
      expect(convertToAttr(new Set([1, "2", "+42", ".5", "1E-3"]))).toEqual({
        NS: ["1", "2", "+42", ".5", "1E-3"],
      });
      expect(convertToAttr(new Set([1n, "2"]))).toEqual({ NS: ["1", "2"] });
      expect(convertToAttr(new Set([NumberValue.from("1"), "2"]))).toEqual({ NS: ["1", "2"] });
    });

    it("converts values to strings in a string set without sorting them", () => {
      expect(convertToAttr(new Set(["2", "qwdq"]))).toEqual({ SS: ["2", "qwdq"] });
      expect(convertToAttr(new Set(["two", 3]))).toEqual({ SS: ["two", "3"] });
      expect(convertToAttr(new Set(["1", 2, 12]))).toEqual({ SS: ["1", "2", "12"] });
    });

    it("rejects non-numeric members in number-first Sets", () => {
      for (const set of [
        new Set([1, "two"]),
        new Set([1n, "two"]),
        new Set([NumberValue.from("1"), "two"]),
      ]) {
        expect(() => convertToAttr(set)).toThrowError(`Sets must contain only one type of data.`);
      }
    });

    it("rejects non-binary members in a binary set", () => {
      for (const set of [
        new Set<any>([new Uint8Array([1]), 2]),
        new Set<any>([new Uint8Array([1]), null]),
      ]) {
        expect(() => convertToAttr(set)).toThrowError(`Sets must contain only one type of data.`);
      }
    });


    describe("set with undefined", () => {
      describe("throws error", () => {
        const testErrorSetWithUndefined = (options?: marshallOptions) => {
          expect(() => {
            convertToAttr(new Set([1, undefined, 3]), options);
          }).toThrowError(`Pass options.removeUndefinedValues=true to remove undefined values from map/array/set.`);
        };

        [undefined, {}, { convertEmptyValues: false }].forEach((options) => {
          it(`when options=${options}`, () => {
            testErrorSetWithUndefined(options);
          });
        });
      });

      it("returns when options.removeUndefinedValues=true", () => {
        expect(convertToAttr(new Set([1, undefined, 3]), { removeUndefinedValues: true })).toEqual({ NS: ["1", "3"] });
      });
    });

    describe("empty set", () => {
      describe("throws error", () => {
        const testErrorEmptySet = (options?: marshallOptions) => {
          expect(() => {
            convertToAttr(new Set([]), options);
          }).toThrowError(`Pass a non-empty set, or options.convertEmptyValues=true.`);
        };

        [undefined, {}, { convertEmptyValues: false }].forEach((options) => {
          it(`when options=${options}`, () => {
            testErrorEmptySet(options);
          });
        });
      });

      it("returns null when options.convertEmptyValues=true", () => {
        expect(convertToAttr(new Set([]), { convertEmptyValues: true })).toEqual({ NULL: true });
      });
    });

    describe("unallowed set", () => {
      it("throws error", () => {
        expect(() => {
          convertToAttr(new Set([true, false]));
        }).toThrowError(`Only Number Set (NS), Binary Set (BS) or String Set (SS) are allowed.`);
      });
    });
  });

  describe("map", () => {
    const arr = [...Array(4).keys()];
    const uint8Arr = new Uint32Array(arr);
    const biguintArr = new BigUint64Array(arr.map(BigInt));

    (
      [
        {
          input: { nullKey: null, boolKey: false },
          output: { nullKey: { NULL: true }, boolKey: { BOOL: false } },
        },
        {
          input: { stringKey: "one", numberKey: 1.01, bigintKey: BigInt(9007199254740996) },
          output: { stringKey: { S: "one" }, numberKey: { N: "1.01" }, bigintKey: { N: "9007199254740996" } },
        },
        {
          input: { uint8ArrKey: uint8Arr, biguintArrKey: biguintArr },
          output: { uint8ArrKey: { B: uint8Arr }, biguintArrKey: { B: biguintArr } },
        },
        {
          input: {
            list1: [null, false],
            list2: ["one", 1.01, BigInt(9007199254740996)],
          },
          output: {
            list1: { L: [{ NULL: true }, { BOOL: false }] },
            list2: { L: [{ S: "one" }, { N: "1.01" }, { N: "9007199254740996" }] },
          },
        },
        {
          input: {
            numberSet: new Set([1, 2, 3]),
            bigintSet: new Set([BigInt(9007199254740996), BigInt(-9007199254740996)]),
            binarySet: new Set([uint8Arr, biguintArr]),
            stringSet: new Set(["one", "two", "three"]),
          },
          output: {
            numberSet: { NS: ["1", "2", "3"] },
            bigintSet: { NS: ["9007199254740996", "-9007199254740996"] },
            binarySet: { BS: [uint8Arr, biguintArr] },
            stringSet: { SS: ["one", "two", "three"] },
          },
        },
      ] as { input: Record<string, NativeAttributeValue>; output: Record<string, AttributeValue> }[]
    ).forEach(({ input, output }) => {
      [true, false].forEach((useObjectCreate) => {
        const inputObject = useObjectCreate ? Object.create(input) : input;
        it(`testing object: ${inputObject}${useObjectCreate && " with Object.create()"}`, () => {
          expect(convertToAttr(inputObject)).toEqual({ M: output });
        });
      });

      const inputMap = new Map(Object.entries(input));
      it(`testing map: ${inputMap}`, () => {
        expect(convertToAttr(inputMap)).toEqual({ M: output });
      });
    });

    describe(`with options.convertEmptyValues=true`, () => {
      const input = { stringKey: "", binaryKey: new Uint8Array(), setKey: new Set([]) };
      const output = { stringKey: { NULL: true }, binaryKey: { NULL: true }, setKey: { NULL: true } };

      [true, false].forEach((useObjectCreate) => {
        const inputObject = useObjectCreate ? Object.create(input) : input;
        it(`testing object${useObjectCreate && " with Object.create()"}`, () => {
          expect(convertToAttr(inputObject, { convertEmptyValues: true })).toEqual({ M: output });
        });
      });

      const inputMap = new Map(Object.entries(input));
      it(`testing map`, () => {
        expect(convertToAttr(inputMap, { convertEmptyValues: true })).toEqual({ M: output });
      });
    });

    describe(`with options.removeUndefinedValues=true`, () => {
      describe("throws error", () => {
        const testErrorMapWithUndefinedValues = (input: any, options?: marshallOptions) => {
          expect(() => {
            convertToAttr(input, options);
          }).toThrowError(`Pass options.removeUndefinedValues=true to remove undefined values from map/array/set.`);
        };

        [undefined, {}, { convertEmptyValues: false }].forEach((options) => {
          const input = { definedKey: "definedKey", undefinedKey: undefined };
          [true, false].forEach((useObjectCreate) => {
            const inputObject = useObjectCreate ? Object.create(input) : input;
            it(`testing object${useObjectCreate && " with Object.create()"} when options=${options}`, () => {
              testErrorMapWithUndefinedValues(inputObject, options);
            });
          });

          const inputMap = new Map(Object.entries(input));
          it(`testing map when options=${options}`, () => {
            testErrorMapWithUndefinedValues(inputMap, options);
          });
        });
      });

      describe(`returns when options.removeUndefinedValues=true`, () => {
        const input = { definedKey: "definedKey", undefinedKey: undefined };
        const output = { definedKey: { S: "definedKey" } };
        [true, false].forEach((useObjectCreate) => {
          const inputObject = useObjectCreate ? Object.create(input) : input;
          it(`testing object${useObjectCreate && " with Object.create()"}`, () => {
            expect(convertToAttr(inputObject, { removeUndefinedValues: true })).toEqual({ M: output });
          });
        });

        const inputMap = new Map(Object.entries(input));
        it(`testing map`, () => {
          expect(convertToAttr(inputMap, { removeUndefinedValues: true })).toEqual({ M: output });
        });
      });
    });

    describe(`testing with function`, () => {
      const input = {
        bool: true,
        func: function () {
          console.log(`bool: ${this.bool}`);
        },
      };
      const output = { bool: { BOOL: true } };

      [true, false].forEach((useObjectCreate) => {
        const inputObject = useObjectCreate ? Object.create(input) : input;
        it(`testing object${useObjectCreate && " with Object.create()"}`, () => {
          expect(convertToAttr(inputObject)).toEqual({ M: output });
        });
      });

      const inputMap = new Map(Object.entries(input));
      it(`testing map`, () => {
        expect(convertToAttr(inputMap)).toEqual({ M: output });
      });
    });

    it(`testing Object.create(null)`, () => {
      expect(convertToAttr(Object.create(null))).toEqual({ M: {} });
    });

    it(`testing empty Map`, () => {
      expect(convertToAttr(new Map())).toEqual({ M: {} });
    });

    it("preserves __proto__ from objects as an own property", () => {
      const input = JSON.parse(`{"__proto__":{"polluted":true},"nested":{"__proto__":"value"}}`);
      const output = convertToAttr(input) as { M: Record<string, any> };

      expect(Object.getPrototypeOf(output.M)).toBe(Object.prototype);
      expect(Object.prototype.hasOwnProperty.call(output.M, "__proto__")).toBe(true);
      expect(output.M.__proto__).toEqual({ M: { polluted: { BOOL: true } } });
      expect(output.M.polluted).toBeUndefined();
      expect(Object.prototype.hasOwnProperty.call(output.M.nested.M, "__proto__")).toBe(true);
      expect(output.M.nested.M.__proto__).toEqual({ S: "value" });
      expect(({} as any).polluted).toBeUndefined();
    });

    it("preserves __proto__ from maps as an own property", () => {
      const output = convertToAttr(new Map([["__proto__", "value"]])) as { M: Record<string, any> };

      expect(Object.getPrototypeOf(output.M)).toBe(Object.prototype);
      expect(Object.prototype.hasOwnProperty.call(output.M, "__proto__")).toBe(true);
      expect(output.M.__proto__).toEqual({ S: "value" });
    });
  });

  describe("string", () => {
    [true, false].forEach((convertClassInstanceToMap) => {
      [true, false].forEach((isClassInstance) => {
        ["", "string", "'single-quote'", '"double-quote"'].forEach((strValue) => {
          const str = isClassInstance ? new String(strValue) : strValue;
          it(`returns for string: ${str}`, () => {
            expect(convertToAttr(str, { convertClassInstanceToMap })).toEqual({ S: str.toString() });
          });
        });

        it("returns null for string when options.convertEmptyValues=true", () => {
          const str = isClassInstance ? new String("") : "";
          expect(convertToAttr(str, { convertClassInstanceToMap, convertEmptyValues: true })).toEqual({ NULL: true });
        });
      });
    });
  });

  describe(`unsupported type`, () => {
    class FooClass {
      constructor(private readonly foo: string) {}
    }

    it(`throws for: undefined`, () => {
      expect(() => {
        convertToAttr(undefined);
      }).toThrowError(`Pass options.removeUndefinedValues=true to remove undefined values from map/array/set.`);
    });

    [new Date(), new FooClass("foo")].forEach((data) => {
      it(`throws for: ${String(data)}`, () => {
        expect(() => {
          convertToAttr(data);
        }).toThrowError(
          `Unsupported type passed: ${String(
            data
          )}. Pass options.convertClassInstanceToMap=true to marshall typeof object as map attribute.`
        );
      });
    });
  });

  describe("typeof object with options.convertClassInstanceToMap=true", () => {
    it("returns map for class", () => {
      class FooClass {
        constructor(
          private readonly nullAttr: null,
          private readonly boolAttr: boolean,
          private readonly strAttr: string,
          private readonly numAttr: number,
          private readonly bigintAttr: bigint,
          private readonly binaryAttr: Uint8Array,
          private readonly listAttr: any[],
          private readonly mapAttr: Record<string, any>
        ) {}
        public exampleMethod() {
          return "This method won't be marshalled";
        }
      }
      expect(
        convertToAttr(
          new FooClass(
            null,
            true,
            "string",
            1,
            BigInt(Number.MAX_VALUE),
            new Uint8Array([...Array(64).keys()]),
            [null, 1, "two", true],
            {
              nullKey: null,
              numKey: 1,
              strKey: "string",
              boolKey: true,
            }
          ),
          {
            convertClassInstanceToMap: true,
          }
        )
      ).toEqual({
        M: {
          nullAttr: { NULL: true },
          boolAttr: { BOOL: true },
          strAttr: { S: "string" },
          numAttr: { N: "1" },
          bigintAttr: { N: BigInt(Number.MAX_VALUE).toString() },
          binaryAttr: { B: new Uint8Array([...Array(64).keys()]) },
          listAttr: { L: [{ NULL: true }, { N: "1" }, { S: "two" }, { BOOL: true }] },
          mapAttr: {
            M: { nullKey: { NULL: true }, numKey: { N: "1" }, strKey: { S: "string" }, boolKey: { BOOL: true } },
          },
        },
      });
    });

    it("returns inherited values from parent class in map", () => {
      class Person {
        protected name: string;
        constructor(name: string) {
          this.name = name;
        }
      }

      class Employee extends Person {
        private department: string;

        constructor(name: string, department: string) {
          super(name);
          this.department = department;
        }

        public getElevatorPitch() {
          return `Hello, my name is ${this.name} and I work in ${this.department}.`;
        }
      }

      expect(convertToAttr(new Employee("John", "Sales"), { convertClassInstanceToMap: true })).toEqual({
        M: {
          name: { S: "John" },
          department: { S: "Sales" },
        },
      });
    });

    it("returns empty for Date object", () => {
      expect(convertToAttr(new Date(), { convertClassInstanceToMap: true })).toEqual({ M: {} });
    });
  });

  describe("imprecise numbers", () => {
    const impreciseNumbers = [
      { val: 1.23e40, str: "1.23e+40" }, // https://github.com/aws/aws-sdk-js-v3/issues/6571
      { val: Number.MAX_VALUE, str: Number.MAX_VALUE.toString() },
      { val: Number.MAX_SAFE_INTEGER + 1, str: (Number.MAX_SAFE_INTEGER + 1).toString() },
    ];

    describe("without allowImpreciseNumbers", () => {
      impreciseNumbers.forEach(({ val }) => {
        it(`throws for imprecise number: ${val}`, () => {
          expect(() => {
            convertToAttr(val);
          }).toThrowError(
            `Number ${val.toString()} is greater than Number.MAX_SAFE_INTEGER. Use NumberValue from @aws-sdk/lib-dynamodb.`
          );
        });
      });
    });

    describe("with allowImpreciseNumbers", () => {
      impreciseNumbers.forEach(({ val, str }) => {
        it(`allows imprecise number: ${val}`, () => {
          expect(convertToAttr(val, { allowImpreciseNumbers: true })).toEqual({ N: str });
        });
      });
    });
  });
});
