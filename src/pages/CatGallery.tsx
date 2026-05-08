import { useState, useEffect } from "react";

interface Cat {
  id: string;
  url: string;
}

export function CatGallery() {
  const [cats, setCats] = useState<Cat[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetch("https://api.thecatapi.com/v1/images/search?limit=10")
      .then((response) => response.json())
      .then((data) => {
        setCats(data);
        setIsLoading(false);
      })
      .catch((error) => {
        console.error(error);
        setIsLoading(false);
      });
  }, []);

  return (
    <div className="p-8">
      <h2 className="text-3xl font-black mb-6 text-gray-800">Cat Gallery 🐱</h2>

      {isLoading ? (
        <p className="text-blue-500 animate-pulse font-bold">Loading cats...</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {cats.map((cat) => (
            <img
              key={cat.id}
              src={cat.url}
              alt="Cat"
              className="rounded-2xl shadow-xl w-full h-64 object-cover"
            />
          ))}
        </div>
      )}
    </div>
  );
}
