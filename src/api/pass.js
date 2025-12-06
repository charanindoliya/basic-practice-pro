
export const forgotPassword = async (email) => {
  const response = await fetch("http://13.127.79.175:4011/forgot-password", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ email }),
  });
  return response.json();
    }