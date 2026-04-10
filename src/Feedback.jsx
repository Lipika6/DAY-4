import { useFormStatus } from "react-dom";
import { submitFeedback } from "./actions";
import { useState } from "react";
import "./Feedback.css";

function SubmitButton() {
    const { pending } = useFormStatus();

    return (
        <button className="submit-button" type="submit" disabled={pending}>
            {pending ? "Submitting..." : "Submit Feedback"}
        </button>
    );
}

export default function Feedback() {
    const [result, setResult] = useState(null);

    async function action(formData) {
        setResult(null);
        const res = await submitFeedback(formData);
        setResult(res.message);
    }

    return (
        <div className="feedback-container">
            <h2>We value your feedback</h2>
            <form action={action} className="feedback-form">
                <div className="form-group">
                    <label htmlFor="name">Name</label>
                    <input type="text" id="name" name="name" required placeholder="Your name" />
                </div>
                <div className="form-group">
                    <label htmlFor="message">Message</label>
                    <textarea id="message" name="message" required placeholder="Your feedback..." rows="5"></textarea>
                </div>
                <SubmitButton />
            </form>
            {result && <div className="success-message">{result}</div>}
        </div>
    );
}
