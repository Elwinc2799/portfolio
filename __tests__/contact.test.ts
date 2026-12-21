import { beforeEach, describe, it, expect, vi } from "vitest";
import type { NextApiRequest, NextApiResponse } from "next";

const send = vi.hoisted(() => vi.fn());
vi.mock("resend", () => ({
    Resend: class {
        emails = { send };
    },
}));

import handler from "@/pages/api/contact";

const body = { name: "Test", email: "test@example.com", subject: "Hi", message: "Hello" };

async function post() {
    const res = { status: vi.fn().mockReturnThis(), json: vi.fn().mockReturnThis() };
    await handler({ method: "POST", body } as NextApiRequest, res as unknown as NextApiResponse);
    return res;
}

describe("/api/contact", () => {
    beforeEach(() => {
        vi.stubEnv("RESEND_API_KEY", "test-key");
        vi.spyOn(console, "error").mockImplementation(() => {});
        send.mockReset();
    });

    it("reports success when the email is sent", async () => {
        send.mockResolvedValue({ data: { id: "1" }, error: null });
        const res = await post();
        expect(res.status).toHaveBeenCalledWith(200);
        expect(res.json).toHaveBeenCalledWith({ ok: true });
    });

    it("reports an error when Resend rejects the email", async () => {
        send.mockResolvedValue({ data: null, error: { name: "validation_error", message: "API key is invalid" } });
        const res = await post();
        expect(res.status).toHaveBeenCalledWith(500);
        expect(res.json).toHaveBeenCalledWith({ error: "Failed to send email" });
    });
});
