
import { describe, it, expect } from "vitest";

import { listings } from "../src/data/listings.js";

import {
  filterListings,
  sortByRent,
  groupByArea,
  averageRent,
  updateListing
} from "../src/lib/listings.js";


describe("filterListings()", () => {

  it("filters listings by area", () => {
    const result = filterListings(listings, {
      area: "Lakeside"
    });

    expect(result.length).toBe(2);
    expect(result.every(x => x.area === "Lakeside")).toBe(true);
  });

  it("filters listings by maximum rent", () => {
    const result = filterListings(listings, {
      maxRent: 10000
    });

    expect(result.every(x => x.rent <= 10000)).toBe(true);
  });

  it("filters by all requested amenities", () => {
    const result = filterListings(listings, {
      amenities: ["WiFi", "Water"]
    });

    expect(result.every(x =>
      x.amenities?.includes("WiFi") &&
      x.amenities?.includes("Water")
    )).toBe(true);
  });

  it("handles listings without amenities", () => {
    const result = filterListings(listings, {
      amenities: ["WiFi"]
    });

    expect(result.every(x =>
      x.amenities?.includes("WiFi")
    )).toBe(true);
  });

  it("returns an empty array when no listing matches", () => {
    expect(
      filterListings(listings, {
        area: "Unknown Area"
      })
    ).toEqual([]);
  });

});


describe("sortByRent()", () => {

  it("sorts rent in ascending order", () => {
    const result = sortByRent(listings, "asc");

    expect(result[0].rent).toBe(5500);
  });

  it("sorts rent in descending order", () => {
    const result = sortByRent(listings, "desc");

    expect(result[0].rent).toBe(35000);
  });

  it("does not change the original array", () => {
    const original = [...listings];

    sortByRent(listings, "asc");

    expect(listings).toEqual(original);
  });

});


describe("groupByArea()", () => {

  it("groups listings by their area", () => {
    const result = groupByArea(listings);

    expect(result.Lakeside.length).toBe(2);
    expect(result.Bagar.length).toBe(2);
  });

  it("returns an empty object for an empty array", () => {
    expect(groupByArea([])).toEqual({});
  });

});


describe("averageRent()", () => {

  it("calculates the rounded average rent", () => {
    const data = [
      { rent: 10000 },
      { rent: 20000 },
      { rent: 30000 }
    ];

    expect(averageRent(data)).toBe(20000);
  });

  it("returns null for an empty array", () => {
    expect(averageRent([])).toBe(null);
  });

});


describe("updateListing()", () => {

  it("updates a listing by its ID", () => {
    const result = updateListing(listings, 1, {
      rent: 12000
    });

    expect(result.find(x => x.id === 1).rent).toBe(12000);
    expect(listings.find(x => x.id === 1).rent).toBe(8500);
  });

  it("does not change the original array", () => {
    const original = [...listings];

    const result = updateListing(listings, 1, {
      rent: 15000
    });

    expect(listings).toEqual(original);
    expect(result).not.toBe(listings);
  });

  it("returns a new array even when ID is not found", () => {
    const result = updateListing(listings, 999, {
      rent: 10000
    });

    expect(result).not.toBe(listings);
    expect(result).toEqual(listings);
  });

});
