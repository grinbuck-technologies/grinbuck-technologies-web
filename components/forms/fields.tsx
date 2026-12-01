import type { CSSProperties } from "react";
import type { FormState } from "@/lib/actions/formState";
import { MONO_LABEL_STYLE } from "@/lib/typography";

const LABEL_STYLE: CSSProperties = {
  ...MONO_LABEL_STYLE,
  display: "block",
  color: "var(--color-subhead)",
  marginBottom: "0.5rem",
};

const CONTROL_STYLE: CSSProperties = {
  width: "100%",
  fontFamily: "var(--font-sans)",
  fontSize: "0.9375rem",
  color: "var(--color-ink)",
  background: "var(--color-paper)",
  border: "1px solid var(--color-hairline-strong)",
  borderRadius: 0,
  padding: "0.875rem 1rem",
  boxSizing: "border-box",
};

const TEXTAREA_ROWS = 5;
const REQUIRED_MARK = " *";

type FieldProps = {
  label: string;
  name: string;
  required?: boolean;
  placeholder?: string;
  type?: "text" | "email";
};

function FieldLabel({ label, name, required }: Pick<FieldProps, "label" | "name" | "required">) {
  return (
    <label htmlFor={name} style={LABEL_STYLE}>
      {label}
      {required ? REQUIRED_MARK : ""}
    </label>
  );
}

/** Labeled single-line text or email input. */
export function TextField({ label, name, required, placeholder, type = "text" }: FieldProps) {
  return (
    <div>
      <FieldLabel label={label} name={name} required={required} />
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        style={CONTROL_STYLE}
        className="form-control"
      />
    </div>
  );
}

/** Labeled multi-line text input. */
export function TextareaField({ label, name, placeholder, required }: Omit<FieldProps, "type">) {
  return (
    <div>
      <FieldLabel label={label} name={name} required={required} />
      <textarea
        id={name}
        name={name}
        required={required}
        placeholder={placeholder}
        rows={TEXTAREA_ROWS}
        style={{ ...CONTROL_STYLE, resize: "vertical" }}
        className="form-control"
      />
    </div>
  );
}

type SelectFieldProps = {
  label: string;
  name: string;
  required?: boolean;
  options: { value: string; label: string }[];
  value?: string;
  onChange?: (value: string) => void;
};

/**
 * Labeled select dropdown. Pass `value`/`onChange` to make it controlled,
 * e.g. to reveal a follow-up field for "Other".
 */
export function SelectField({ label, name, required, options, value, onChange }: SelectFieldProps) {
  return (
    <div>
      <FieldLabel label={label} name={name} required={required} />
      <select
        id={name}
        name={name}
        required={required}
        style={CONTROL_STYLE}
        className="form-control"
        value={value}
        defaultValue={value === undefined ? "" : undefined}
        onChange={onChange ? (event) => onChange(event.target.value) : undefined}
      >
        <option value="" disabled>
          Choose one
        </option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}

/** Square submit button that reflects `useActionState`'s pending status. */
export function SubmitButton({ pending, label }: { pending: boolean; label: string }) {
  return (
    <button
      type="submit"
      disabled={pending}
      className="btn-cta btn-cta-brand"
      style={{
        display: "inline-flex",
        alignItems: "center",
        minHeight: "52px",
        padding: "0 1.75rem",
        background: "var(--color-brand-on-dark)",
        color: "var(--color-paper)",
        fontFamily: "var(--font-sans)",
        fontSize: "0.9375rem",
        fontWeight: 700,
        border: "none",
        borderRadius: 0,
        cursor: pending ? "default" : "pointer",
        opacity: pending ? 0.65 : 1,
      }}
    >
      {pending ? "Sending..." : label}
    </button>
  );
}

/** Success or error banner rendered from a form's `useActionState` result. */
export function FormStatusMessage({ state }: { state: FormState }) {
  if (state.status === "idle") return null;

  const isSuccess = state.status === "success";
  return (
    <div
      role="status"
      style={{
        padding: "1rem 1.25rem",
        border: `1px solid ${isSuccess ? "var(--color-brand-on-dark)" : "var(--color-hairline-strong)"}`,
        background: isSuccess ? "var(--color-brand-glow)" : "var(--color-error-surface)",
        color: "var(--color-ink)",
        fontSize: "0.9375rem",
        lineHeight: 1.5,
      }}
    >
      {state.message}
    </div>
  );
}
