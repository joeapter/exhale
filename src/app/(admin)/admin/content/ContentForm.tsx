"use client";

import { useState } from "react";

type Item = {
  key: string;
  label: string;
  section: string;
  value: string;
  type: "TEXT" | "RICHTEXT";
};

type SaveState = "idle" | "saving" | "saved" | "error";

async function getErrorMessage(response: Response) {
  try {
    const body = (await response.json()) as { error?: string };
    return body.error ?? "Failed to save.";
  } catch {
    return "Failed to save.";
  }
}

export default function ContentForm({
  items,
  initialWhisperMode,
}: {
  items: Item[];
  initialWhisperMode: boolean;
}) {
  const [values, setValues] = useState<Record<string, string>>(
    Object.fromEntries(items.map((item) => [item.key, item.value]))
  );
  const [whisperMode, setWhisperMode] = useState(initialWhisperMode);
  const [fieldStates, setFieldStates] = useState<Record<string, SaveState>>({});
  const [allState, setAllState] = useState<SaveState>("idle");
  const [whisperState, setWhisperState] = useState<SaveState>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const sections = Array.from(new Set(items.map((item) => item.section)));

  async function save(payload: {
    values?: Record<string, string>;
    whisperMode?: boolean;
  }) {
    const response = await fetch("/api/admin/content", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (response.status === 401) {
      window.location.assign("/admin/login");
      throw new Error("Your admin session expired. Please sign in again.");
    }

    if (!response.ok) throw new Error(await getErrorMessage(response));
  }

  async function handleFieldSave(key: string) {
    setFieldStates((states) => ({ ...states, [key]: "saving" }));
    try {
      await save({ values: { [key]: values[key] ?? "" } });
      setErrorMessage("");
      setFieldStates((states) => ({ ...states, [key]: "saved" }));
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : "Failed to save."
      );
      setFieldStates((states) => ({ ...states, [key]: "error" }));
    }
  }

  async function handleWhisperToggle(enabled: boolean) {
    setWhisperMode(enabled);
    setWhisperState("saving");
    try {
      await save({ whisperMode: enabled });
      setErrorMessage("");
      setWhisperState("saved");
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : "Failed to save."
      );
      setWhisperMode(!enabled);
      setWhisperState("error");
    }
  }

  async function handleSaveAll() {
    setAllState("saving");
    try {
      await save({ values, whisperMode });
      setErrorMessage("");
      setAllState("saved");
      setFieldStates(
        Object.fromEntries(items.map((item) => [item.key, "saved" as SaveState]))
      );
      setWhisperState("saved");
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : "Failed to save."
      );
      setAllState("error");
    }
  }

  function updateValue(key: string, value: string) {
    setValues((current) => ({ ...current, [key]: value }));
    setFieldStates((states) => ({ ...states, [key]: "idle" }));
    setAllState("idle");
  }

  const inputBase = {
    fontFamily: "Jost",
    fontWeight: 300,
    fontSize: "0.875rem",
    background: "var(--color-linen)",
    border: "1px solid rgba(184,144,128,0.25)",
    color: "var(--color-espresso)",
    width: "100%",
    outline: "none",
  };

  return (
    <div className="space-y-10">
      {errorMessage ? (
        <div
          className="p-4"
          role="alert"
          style={{
            background: "rgba(184, 144, 128, 0.08)",
            border: "1px solid rgba(184, 144, 128, 0.35)",
            fontFamily: "Jost",
            fontSize: "0.8125rem",
            color: "var(--color-candle)",
          }}
        >
          {errorMessage}
        </div>
      ) : null}

      <section
        className="p-6"
        style={{
          background: whisperMode ? "#F1E8D9" : "#FAF7F2",
          border: `1px solid ${whisperMode ? "rgba(184,148,99,0.55)" : "rgba(228,216,201,0.8)"}`,
        }}
      >
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="label-sm mb-2" style={{ color: "var(--color-clay)" }}>
              Homepage display
            </div>
            <h2
              style={{
                fontFamily: "Cormorant Garamond, Georgia, serif",
                fontWeight: 300,
                fontSize: "1.75rem",
                color: "var(--color-espresso)",
              }}
            >
              Whisper mode
            </h2>
            <p
              className="mt-2 max-w-xl"
              style={{
                fontFamily: "Jost",
                fontWeight: 300,
                fontSize: "0.875rem",
                lineHeight: 1.7,
                color: "var(--color-taupe)",
              }}
            >
              When enabled, the homepage only shows the hero, waitlist strip,
              testimonials, and footer.
            </p>
          </div>
          <div className="flex items-center gap-4">
            <span className="label-sm" style={{ color: "var(--color-taupe)" }}>
              {whisperMode ? "On" : "Off"}
            </span>
            <button
              type="button"
              role="switch"
              aria-checked={whisperMode}
              aria-label="Toggle whisper mode"
              onClick={() => handleWhisperToggle(!whisperMode)}
              disabled={whisperState === "saving"}
              className="relative h-7 w-14 rounded-full transition-colors disabled:opacity-60"
              style={{
                background: whisperMode
                  ? "var(--color-espresso)"
                  : "var(--color-stone)",
              }}
            >
              <span
                className="absolute top-1 h-5 w-5 rounded-full transition-all"
                style={{
                  left: whisperMode ? "2rem" : "0.25rem",
                  background: "var(--color-warm-white)",
                }}
              />
            </button>
          </div>
        </div>
        <Status state={whisperState} />
      </section>

      {sections.map((section) => (
        <section key={section}>
          <div className="mb-4">
            <h2
              style={{
                fontFamily: "Cormorant Garamond, Georgia, serif",
                fontWeight: 300,
                fontSize: "1.5rem",
                color: "var(--color-espresso)",
              }}
            >
              {section}
            </h2>
          </div>
          <div className="space-y-4">
            {items
              .filter((item) => item.section === section)
              .map((item) => (
                <div
                  key={item.key}
                  className="p-5"
                  style={{
                    background: "#FAF7F2",
                    border: "1px solid rgba(228,216,201,0.8)",
                  }}
                >
                  <div className="mb-3">
                    <div
                      style={{
                        fontFamily: "Jost",
                        fontWeight: 400,
                        fontSize: "0.875rem",
                        color: "var(--color-espresso)",
                      }}
                    >
                      {item.label}
                    </div>
                    <div className="label-sm text-[#9B8F84] mt-0.5">
                      {item.key}
                    </div>
                  </div>

                  {item.type === "RICHTEXT" ? (
                    <textarea
                      value={values[item.key] ?? ""}
                      onChange={(event) =>
                        updateValue(item.key, event.target.value)
                      }
                      rows={4}
                      style={{
                        ...inputBase,
                        padding: "0.75rem",
                        resize: "vertical",
                        lineHeight: 1.7,
                      }}
                    />
                  ) : (
                    <input
                      value={values[item.key] ?? ""}
                      onChange={(event) =>
                        updateValue(item.key, event.target.value)
                      }
                      style={{ ...inputBase, padding: "0.625rem 0.75rem" }}
                    />
                  )}

                  <div className="mt-3 flex items-center gap-3">
                    <SaveButton
                      state={fieldStates[item.key] ?? "idle"}
                      onClick={() => handleFieldSave(item.key)}
                      label="Save field"
                    />
                    <Status state={fieldStates[item.key] ?? "idle"} />
                  </div>
                </div>
              ))}
          </div>
        </section>
      ))}

      <div
        className="sticky bottom-0 flex items-center gap-4 py-5"
        style={{
          background:
            "linear-gradient(180deg, rgba(248,245,240,0) 0%, #F8F5F0 30%)",
        }}
      >
        <SaveButton
          state={allState}
          onClick={handleSaveAll}
          label="Save all changes"
          prominent
        />
        <Status state={allState} />
      </div>
    </div>
  );
}

function SaveButton({
  state,
  onClick,
  label,
  prominent = false,
}: {
  state: SaveState;
  onClick: () => void;
  label: string;
  prominent?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={state === "saving"}
      className={`${prominent ? "px-7 py-3" : "px-4 py-2"} uppercase transition-all disabled:opacity-60`}
      style={{
        fontFamily: "Jost",
        fontWeight: 400,
        fontSize: "0.6875rem",
        letterSpacing: "0.16em",
        background: prominent ? "var(--color-espresso)" : "transparent",
        color: prominent ? "#FAF7F2" : "var(--color-espresso)",
        border: prominent
          ? "1px solid var(--color-espresso)"
          : "1px solid rgba(184,144,128,0.45)",
        cursor: state === "saving" ? "not-allowed" : "pointer",
      }}
    >
      {state === "saving" ? "Saving..." : label}
    </button>
  );
}

function Status({ state }: { state: SaveState }) {
  if (state === "saved") {
    return (
      <span style={{ fontFamily: "Jost", fontSize: "0.8125rem", color: "#5A7A5A" }}>
        Saved.
      </span>
    );
  }
  if (state === "error") {
    return (
      <span
        style={{
          fontFamily: "Jost",
          fontSize: "0.8125rem",
          color: "var(--color-candle)",
        }}
      >
        Save failed. Please try again.
      </span>
    );
  }
  return null;
}
