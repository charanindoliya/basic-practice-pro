export const getPayment = async () => {
    const response = await fetch(`${import.meta.env.VITE_API_URL}/payments/me`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${sessionStorage.getItem("token")}`,
      },
    });
  
    const json = await response.json();
  
    return json.data || [];
};