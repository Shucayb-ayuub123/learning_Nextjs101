"use client";

export default function LoginPage() {

 async function handleSubmit(event) {
    event.preventDefault();

    const formData = new FormData(event.target);

    const email = formData.get("email");
    const password = formData.get("password");

    console.log("Email:", email);
    console.log("Password:", password);
    alert('Login form submitted!')

     try {
      const response = await fetch("/api/Login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      console.log(data);
      alert(data.message);

    } catch (error) {
      console.error("Login request failed:", error);
    }
  }

  return (
    <div>
      <h1>Welcome back</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="email"
          name="email"
          placeholder="Enter email"
          required
        />

        <input
          type="password"
          name="password"
          placeholder="Enter password"
          required
        />

        <button type="submit">Login</button>
      </form>
    </div>
  );
}