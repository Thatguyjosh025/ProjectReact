import daisy from "../assets/daisy.jfif";
import plumeria from "../assets/plumeria.jfif";
import rose from "../assets/rose.jfif";

interface Flower {
  name: string;
  img: string;
}

function Products() {
  const flowers: Flower[] = [
    { name: "Daisy Bouquet", img: daisy },
    { name: "Plumeria Bundle", img: plumeria },
    { name: "Rose Bouquet", img: rose },
  ];

  return (
    <div className="container my-5">
      <h2
        className="text-center mb-4"
        style={{ color: "#800080", fontWeight: "bold" }}
      >
        Our Flowers
      </h2>

      <div className="row">
        {flowers.map((flower, index) => (
          <div
            className="col-md-4"
            key={index}
            style={{ animation: `fadeUp 1s ease ${index * 0.3}s both` }}
          >
            <div
              className="card shadow"
              style={{
                marginBottom: "20px",
                border: "2px solid #ff69b4",
                transition: "transform 0.4s ease, box-shadow 0.4s ease",
                cursor: "pointer"
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLDivElement).style.transform = "scale(1.05)";
                (e.currentTarget as HTMLDivElement).style.boxShadow = "0 10px 25px rgba(0,0,0,0.3)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLDivElement).style.transform = "scale(1)";
                (e.currentTarget as HTMLDivElement).style.boxShadow = "";
              }}
            >
              <img
                src={flower.img}
                className="card-img-top"
                alt={flower.name}
                style={{ height: "250px", objectFit: "cover" }}
              />
              <div className="card-body text-center">
                <h5 style={{ color: "#1a1a40" }}>{flower.name}</h5>
                {/* <button
                  className="btn"
                  style={{
                    backgroundColor: "#1a1a40",
                    color: "#fff",
                    transition: "background-color 0.3s ease"
                  }}
                >
                  Add to Cart
                </button> */}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Products;