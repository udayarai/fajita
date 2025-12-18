import createFetchMock from "vitest-fetch-mock";
import { describe, vi } from "vitest";
const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;
import { getRestaurants } from "../../src/services/restaurants";

// Mock fetch function
createFetchMock(vi).enableMocks();

describe("GET Restaurants", () => {
  test("Test success headers + status", async () => {
    fetch.mockResponseOnce(JSON.stringify({ token: "newToken" }), {
      status: 200,
    });
    await getRestaurants("testToken");

    const fetchArguments = fetch.mock.lastCall;
    const url = fetchArguments[0];
    const options = fetchArguments[1];

    expect(url).toEqual(`${BACKEND_URL}/restaurants`);
    expect(options.method).toEqual("GET");
    expect(options.headers["Authorization"]).toEqual("Bearer testToken");
  });

  test("Test failed headers + status", async () => {
    fetch.mockResponseOnce(
      JSON.stringify({ message: "something went wrong" }),
      { status: 400 }
    );

    const result = await getRestaurants("testToken");

    expect(result.ok).toBe(false);
    expect(result.status).toBe(400);
    expect(result.error).toBe("something went wrong");
  });
});
