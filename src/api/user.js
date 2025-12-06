
export const getUserProfile = async () => {
  const response = await fetch(`${import.meta.env.VITE_API_URL}/users/me`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${sessionStorage.getItem("token")}`,
    },
  });
  return response.json();
}