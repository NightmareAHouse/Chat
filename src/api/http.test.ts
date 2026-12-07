import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"
import { request, setAuthToken } from "@/api/http"
import { ApiError } from "@/api/errors"

const fetchMock = vi.fn()

beforeEach(() => {
  vi.stubGlobal("fetch", fetchMock)
  setAuthToken("test-token")
})

afterEach(() => {
  vi.unstubAllGlobals()
  fetchMock.mockReset()
  setAuthToken(null)
})

describe("request", () => {
  it("sends Authorization header and returns parsed JSON", async () => {
    fetchMock.mockResolvedValue(Response.json([{ id: "chat-1" }]))

    const data = await request("/chats")
    expect(data).toEqual([{ id: "chat-1" }])

    const [url, init] = fetchMock.mock.calls[0]
    expect(url).toBe("/api/chats")
    expect(new Headers(init.headers).get("Authorization")).toBe(
      "Bearer test-token"
    )
  })

  it("throws ApiError with code and message from error body", async () => {
    fetchMock.mockResolvedValue(
      Response.json(
        {
          error: {
            code: "VALIDATION_ERROR",
            message: "Message cannot be empty",
          },
        },
        { status: 400 }
      )
    )

    const promise = request("/chats/chat-1/messages", {
      method: "POST",
      body: { content: "" },
    })
    await expect(promise).rejects.toBeInstanceOf(ApiError)
    await expect(promise).rejects.toMatchObject({
      status: 400,
      code: "VALIDATION_ERROR",
      message: "Message cannot be empty",
    })
  })

  it("throws UNAUTHORIZED without token and does not call fetch", async () => {
    setAuthToken(null)

    const promise = request("/chats")
    await expect(promise).rejects.toMatchObject({
      status: 401,
      code: "UNAUTHORIZED",
    })
    expect(fetchMock).not.toHaveBeenCalled()
  })

  it("throws NETWORK_ERROR when fetch itself fails", async () => {
    fetchMock.mockRejectedValue(new TypeError("Failed to fetch"))

    const promise = request("/chats")
    await expect(promise).rejects.toBeInstanceOf(ApiError)
    await expect(promise).rejects.toMatchObject({
      status: 0,
      code: "NETWORK_ERROR",
      message: "No connection to the server",
    })
  })
})
