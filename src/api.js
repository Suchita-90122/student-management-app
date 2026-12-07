const API_URL = `${
  import.meta.env.VITE_API_URL || "http://localhost:5000"
}/api/students`;

async function request(endpoint = "", options = {}) {
  const response = await fetch(`${API_URL}${endpoint}`, {
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
    ...options,
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Something went wrong.");
  }

  return data;
}

export const getStudents = () => request();

export const addStudent = (student) =>
  request("", {
    method: "POST",
    body: JSON.stringify(student),
  });

export const updateStudent = (id, student) =>
  request(`/${id}`, {
    method: "PUT",
    body: JSON.stringify(student),
  });

export const deleteStudent = (id) =>
  request(`/${id}`, {
    method: "DELETE",
  });