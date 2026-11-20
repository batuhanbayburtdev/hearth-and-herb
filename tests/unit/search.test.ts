import { describe, it, expect } from "vitest";
import { recipes } from "./fixtures/recipes";
import { normalize, searchRecipes, MAX_QUERY_LENGTH, MIN_QUERY_LENGTH } from "../../app/lib/search";

const ids = (query: string) => searchRecipes(recipes, query).map((r) => r.id);

describe("normalize()", () => {
    it("lowercases, strips accents and collapses whitespace", () => {
        expect(normalize("  ShAkShÚka   Eggs ")).toBe("shakshuka eggs");
    });
});

describe("searchRecipes(): positive cases", () => {
    it("finds a recipe by exact title", () => {
        expect(ids("Shakshuka")).toEqual([3]);
    });

    it("finds a recipe by partial title", () => {
        expect(ids("pizz")).toEqual([5]);
    });

    it("matches ingredients", () => {
        expect(ids("feta")).toEqual([3, 6]);
    });

    it("matches category", () => {
        expect(ids("dessert")).toEqual([8]);
    });

    it("requires all words, in any order", () => {
        expect(ids("chocolate cake")).toEqual([8]);
        expect(ids("cake chocolate")).toEqual([8]);
        expect(ids("garlic onion")).toEqual([3, 4, 7,9]);
    });

    it.each([
        ["SHAKSHUKA"],
        ["shakshuka"],
        ["ShAkShUkA"],
        ["  shakshuka  "],
        ["shakshúka"],
    ])("handles input variation %j", (query) => {
        expect(ids(query)).toEqual([3]);
    });

    it("finds Turkish characters typed without diacritics", () => {
        expect(ids("corbasi")).toEqual([9]);
        expect(ids("Çorbası")).toEqual([9]);
    });
});

describe("searchRecipes(): negative cases", () => {
    it.each([["xyz"], ["pizzaa"], ["<script>alert(1)</script>"], ["' OR 1=1 --"], ["12345"]])(
        "returns no results for %j",
        (query) => {
            expect(ids(query)).toEqual([]);
        },
    );
});

describe("searchRecipes(): empty input", () => {
    it.each([[""], ["   "], ["\t\n"]])("returns all recipes for %j", (query) => {
        expect(ids(query)).toHaveLength(recipes.length);
    });
});

describe("searchRecipes(): boundary values", () => {
    it(`ignores queries shorter than ${MIN_QUERY_LENGTH} characters`, () => {
        expect(ids("p")).toHaveLength(recipes.length);
    });

    it(`filters at exactly ${MIN_QUERY_LENGTH} characters`, () => {
        expect(ids("pi")).toEqual([2, 3, 5]);
    });

    it(`accepts a query of exactly ${MAX_QUERY_LENGTH} characters`, () => {
        const q = "x".repeat(MAX_QUERY_LENGTH);
        expect(q).toHaveLength(MAX_QUERY_LENGTH);
        expect(ids(q)).toEqual([]);
    });

    it(`truncates input beyond ${MAX_QUERY_LENGTH} characters`, () => {
        // "pizza" + spaces + "x" = 51 chars; the trailing "x" falls outside the limit
        const q = "pizza".padEnd(MAX_QUERY_LENGTH, " ") + "x";
        expect(q).toHaveLength(MAX_QUERY_LENGTH + 1);
        expect(ids(q)).toEqual([5]);
    });
});

describe("searchRecipes(): integrity", () => {
    it("does not mutate the input array", () => {
        const copy = [...recipes];
        searchRecipes(recipes, "egg");
        expect(recipes).toEqual(copy);
    });

    it("works on a filtered subset (search within a category)", () => {
        const breakfast = recipes.filter((r) => r.category === "Breakfast");
        expect(searchRecipes(breakfast, "egg").map((r) => r.id)).toEqual([2, 3]);
    });
});