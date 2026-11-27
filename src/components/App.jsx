// create your App component here
import { useState, useEffect } from "react";

const DOG_URL = "https://dog.ceo/api/breeds/image/random";

async function requestDogImage() {
  const response = await fetch(DOG_URL);
  const data = await response.json();
  // The API returns { message: "<image url>", status: "success" }
  if (!data.message) throw new Error("No image returned");
  return data.message;
}

function App() {
  const [dogImage, setDogImage] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Side effect: fetch a random dog when the app first loads.
  useEffect(() => {
    let ignore = false;

    requestDogImage()
      .then((url) => {
        if (!ignore) setDogImage(url);
      })
      .catch((err) => {
        if (!ignore) setError(err.message);
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });

    return () => {
      ignore = true;
    };
  }, []);

  // Event handler: fetch a new dog when the button is clicked.
  async function handleNewDog() {
    setLoading(true);
    setError("");
    try {
      setDogImage(await requestDogImage());
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      {loading && <p>Loading...</p>}
      {error && <p role="alert">Could not load a dog: {error}</p>}
      {!loading && dogImage && <img src={dogImage} alt="A Random Dog" />}
      <button type="button" onClick={handleNewDog} disabled={loading}>
        Get a New Dog
      </button>
    </div>
  );
}

export default App;
