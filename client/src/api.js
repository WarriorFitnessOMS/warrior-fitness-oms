// One helper to call the backend. It adds the login token for us.
export async function api(url, method = "GET", body) {
  const res = await fetch("/v1/api" + url, {
    method,
    headers: {
      "Content-Type": "application/json",
      Authorization: "Bearer " + localStorage.getItem("token"),
    },
    body: body ? JSON.stringify(body) : undefined,
  });

  // Token is missing or old, so go back to login
  if (res.status === 401 && url !== "/auth/login") {
    localStorage.removeItem("token");
    window.location.href = "/v1/login";
  }

  const data = await res.json();
  if (!res.ok) throw new Error(data.message);
  return data;
}
