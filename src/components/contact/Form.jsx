import { useForm, ValidationError } from "@formspree/react";
import Button from "../ui/Button";

const fieldClass = "field";
const labelClass = "mb-1.5 block font-medium";

const Form = () => {
  const [state, handleSubmit] = useForm("xojagqol");

  if (state.succeeded) {
    return (
      <p role="status" className="panel self-start p-7 text-lg text-ink">
        Message sent. I&rsquo;ll reply to your email soon.
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="panel p-6 text-ink sm:p-8">
      <div className="mb-5">
        <label htmlFor="name" className={labelClass}>
          Name
        </label>
        <input
          id="name"
          type="text"
          name="name"
          required
          placeholder="Your name"
          className={fieldClass}
        />
      </div>

      <div className="mb-5">
        <label htmlFor="email" className={labelClass}>
          Email
        </label>
        <input
          id="email"
          type="email"
          name="email"
          required
          placeholder="you@company.com"
          className={fieldClass}
        />
        <ValidationError
          prefix="Email"
          field="email"
          errors={state.errors}
          className="mt-1 text-sm font-medium text-danger"
        />
      </div>

      <div className="mb-6">
        <label htmlFor="message" className={labelClass}>
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows="5"
          required
          placeholder="A few lines about what you need"
          className={fieldClass}
        />
        <ValidationError
          prefix="Message"
          field="message"
          errors={state.errors}
          className="mt-1 text-sm font-medium text-danger"
        />
      </div>

      <ValidationError
        errors={state.errors}
        className="mb-4 text-sm font-medium text-danger"
      />

      <Button type="submit" disabled={state.submitting}>
        {state.submitting ? "Sending…" : "Send message"}
      </Button>
    </form>
  );
};

export default Form;
