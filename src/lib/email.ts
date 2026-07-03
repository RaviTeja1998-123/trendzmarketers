/**
 * Reusable utility to send email notifications for form submissions using Web3Forms (free tier).
 * Automatically reads the access key from environment variables (VITE_WEB3FORMS_ACCESS_KEY).
 * If the key is not defined, it will log the lead to the console and return success as false,
 * preventing any crashes.
 */
export const sendEmailNotification = async (accessKey: string | undefined, subject: string, data: Record<string, any>) => {
  if (!accessKey) {
    console.warn("Web3Forms access key is missing. Email trigger skipped. Submission data:", data);
    return { success: false, message: "Missing Web3Forms access key" };
  }

  // Pre-format any array values (like selected services checklist) to strings for clean display
  const formattedData: Record<string, any> = {};
  for (const [key, value] of Object.entries(data)) {
    if (Array.isArray(value)) {
      formattedData[key] = value.join(", ");
    } else {
      formattedData[key] = value;
    }
  }

  try {
    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json"
      },
      body: JSON.stringify({
        access_key: accessKey,
        subject: subject,
        from_name: "TrendZ Marketers Website",
        ...formattedData
      })
    });

    const result = await response.json();
    return { success: result.success, message: result.message };
  } catch (error) {
    console.error("Failed to send email notification:", error);
    return { success: false, error };
  }
};
