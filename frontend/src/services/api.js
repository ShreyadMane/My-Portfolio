const API_BASE_URL = import.meta.env.VITE_API_URL;

export async function submitContactForm(payload) {
  if (!API_BASE_URL) {
    await new Promise((resolve) => setTimeout(resolve, 700));

    return {
      success: true,
      message:
        "Frontend demo mode is active. Add VITE_API_URL later to connect this form to your backend.",
    };
  }

  const response = await fetch(`${API_BASE_URL}/contact`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error("Unable to submit your message right now.");
  }

  return response.json();
}
