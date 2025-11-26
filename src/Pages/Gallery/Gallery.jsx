import { useState, useEffect } from "react";
import {
  collection,
  getDocs,
  addDoc,
  deleteDoc,
  doc,
} from "firebase/firestore";
import { db, auth } from "../../Firebase";
import GalleryForm from "./GalleryForm";
import GalleryList from "./GalleryList";
import "./Style/Gallery.css";
import { Helmet } from "react-helmet-async";

function Gallery() {
  const [images, setImages] = useState([]);
  const [userRole, setUserRole] = useState("user");

  useEffect(() => {
    const fetchUserRole = async () => {
      if (auth.currentUser) {
        const usersRef = collection(db, "users");
        const snapshot = await getDocs(usersRef);
        const currUser = snapshot.docs.find(
          (d) => d.id === auth.currentUser.uid
        );

        if (currUser) setUserRole(currUser.data().role);
      }
    };

    fetchUserRole();
  }, []);

  // Fetch images
  useEffect(() => {
    const fetchImages = async () => {
      const imgRef = collection(db, "Gallery");
      const snapshot = await getDocs(imgRef);
      setImages(snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() })));
    };

    fetchImages();
  }, []);

  // Add Image
  const handleAddImage = async (imageURL) => {
    const docRef = await addDoc(collection(db, "Gallery"), {
      ImageURL: imageURL,
    });

    setImages([...images, { id: docRef.id, ImageURL: imageURL }]);
  };

  // Delete Image
  const handleDelete = async (id) => {
    await deleteDoc(doc(db, "Gallery", id));
    setImages(images.filter((img) => img.id !== id));
  };

  return (
    <>
      <Helmet>
        <title>Image Gallery | Suscom Energy Solutions</title>

        <meta
          name="description"
          content="Explore the image gallery of Suscom Energy Solutions featuring industrial automation products, cables, connectors, OEM solutions, and manufacturing facilities."
        />

        <meta
          name="keywords"
          content="Suscom gallery, product images, industrial automation, connectors, cables, Suscom Energy Solutions"
        />

        <link rel="canonical" href="https://suscomenergy.com/gallery" />

        {/* OG Tags */}
        <meta
          property="og:title"
          content="Suscom Energy Solutions - Image Gallery"
        />
        <meta
          property="og:description"
          content="Browse product and facility images from Suscom Energy Solutions."
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://suscomenergy.com/gallery" />
        <meta property="og:image" content="/logo192.png" />

        {/* Twitter Tags */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Suscom Energy Image Gallery" />
        <meta
          name="twitter:description"
          content="Explore the official Suscom Energy Solutions photo gallery."
        />
        <meta name="twitter:image" content="/logo192.png" />
      </Helmet>
      <div className="gallery-container container py-5">
        <h1 className="fw-bold text-center mb-4">Image Gallery</h1>

        {userRole === "admin" && (
          <GalleryForm handleAddImage={handleAddImage} />
        )}

        <GalleryList
          images={images}
          userRole={userRole}
          handleDelete={handleDelete}
        />
      </div>{" "}
    </>
  );
}

export default Gallery;
