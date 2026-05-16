const API_KEY = "AIzaSyAVtIQhJh5HL-BS80EU2aF098IJM7NQgds";
const url = `https://identitytoolkit.googleapis.com/v1/accounts:signUp?key=${API_KEY}`;

async function testKey() {
  try {
    const response = await fetch(url, {
      method: 'POST',
      body: JSON.stringify({
        email: "test@example.com",
        password: "password",
        returnSecureToken: true
      }),
      headers: { 'Content-Type': 'application/json' }
    });
    const data = await response.json();
    console.log(JSON.stringify(data, null, 2));
  } catch (err) {
    console.error(err);
  }
}

testKey();
