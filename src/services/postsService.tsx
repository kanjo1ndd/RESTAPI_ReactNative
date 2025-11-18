export const updatePost = async (id: number, data: any) => {
  const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  return response.json();
};

export const createPost = async (data: any) => {
  const response = await fetch(`https://jsonplaceholder.typicode.com/posts`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });

  return response.json();
};

export const getPosts = async () => {
  const res = await fetch(`https://jsonplaceholder.typicode.com/posts?_limit=20`);
  return res.json();
};