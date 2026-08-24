import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { ContactSection } from "./ContactSection";

const fillForm = async (user, overrides = {}) => {
  const values = {
    name: "Recruiter",
    email: "recruiter@company.com",
    message: "We have a React role that might suit you.",
    ...overrides,
  };

  await user.type(screen.getByLabelText(/your name/i), values.name);
  await user.type(screen.getByLabelText(/your email/i), values.email);
  await user.type(screen.getByLabelText(/your message/i), values.message);
  return values;
};

const submit = () => screen.getByRole("button", { name: /send message/i });

describe("ContactSection", () => {
  beforeEach(() => {
    vi.stubGlobal("fetch", vi.fn());
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it("posts the form values to the contact endpoint and clears the form", async () => {
    const user = userEvent.setup();
    fetch.mockResolvedValue({ ok: true, json: async () => ({ ok: true }) });

    render(<ContactSection />);
    const values = await fillForm(user);
    await user.click(submit());

    await waitFor(() => expect(fetch).toHaveBeenCalledTimes(1));

    const [url, init] = fetch.mock.calls[0];
    expect(url).toBe("/api/contact");
    expect(init.method).toBe("POST");
    expect(JSON.parse(init.body)).toMatchObject(values);

    await waitFor(() =>
      expect(screen.getByLabelText(/your name/i)).toHaveValue("")
    );
  });

  it("blocks submission and shows field errors when input is invalid", async () => {
    const user = userEvent.setup();
    render(<ContactSection />);

    await user.click(submit());

    expect(await screen.findByText(/please enter your name/i)).toBeInTheDocument();
    expect(fetch).not.toHaveBeenCalled();
  });

  it("rejects a message that is too short", async () => {
    const user = userEvent.setup();
    render(<ContactSection />);

    await fillForm(user, { message: "hi" });
    await user.click(submit());

    expect(
      await screen.findByText(/at least 10 characters/i)
    ).toBeInTheDocument();
    expect(fetch).not.toHaveBeenCalled();
  });

  it("surfaces a server error and offers the mailto fallback", async () => {
    const user = userEvent.setup();
    fetch.mockResolvedValue({
      ok: false,
      status: 502,
      json: async () => ({ error: "Could not send your message." }),
    });

    render(<ContactSection />);
    await fillForm(user);
    await user.click(submit());

    expect(
      await screen.findByText(/could not send your message/i)
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /email me directly/i })
    ).toHaveAttribute("href", "mailto:ghaithjridi5@gmail.com");
  });

  it("does not fire a second request while one is in flight", async () => {
    const user = userEvent.setup();
    // Hold the request open so the in-flight window is deterministic rather
    // than a race against a timer.
    let releaseRequest;
    fetch.mockImplementation(
      () => new Promise((resolve) => {
        releaseRequest = () => resolve({ ok: true, json: async () => ({}) });
      })
    );

    render(<ContactSection />);
    await fillForm(user);
    await user.click(submit());

    const button = await screen.findByRole("button", { name: /sending/i });
    expect(button).toBeDisabled();

    await user.click(button);
    expect(fetch).toHaveBeenCalledTimes(1);

    releaseRequest();
    await waitFor(() =>
      expect(screen.getByRole("button", { name: /send message/i })).toBeEnabled()
    );
  });
});
