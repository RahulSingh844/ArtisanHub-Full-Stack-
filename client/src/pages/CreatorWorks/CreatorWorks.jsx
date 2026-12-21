import MainLayout from "../../components/layout/MainLayout";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

function CreatorWorks() {

  const [works, setWorks] = useState([]);
  const [openMenu, setOpenMenu] = useState(null);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [workVideo, setWorkVideo] = useState(null);
  const [workImages, setWorkImages] = useState([]);
  const [currentIndexes, setCurrentIndexes] = useState({});
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");


  // GET ALL WORKS

  const getWorks = async () => {

    try {

      const token = localStorage.getItem("token");

      const response = await axios.get(
        "http://localhost:5050/api/creators/me/works",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setWorks(response.data);

    } catch (error) {

      console.log("Error fetching works:", error);

      setError(
        error.response?.data?.message ||
        "Failed to load works."
      );

    } finally {

      setLoading(false);

    }

  };


  useEffect(() => {

    getWorks();

  }, []);

  // Image slider
  const nextMedia = (workId, mediaLength) => {

    setCurrentIndexes((prev) => ({
      ...prev,

      [workId]:
        ((prev[workId] || 0) + 1) % mediaLength,
    }));

  };


           const previousMedia = (workId, mediaLength) => {

    setCurrentIndexes((prev) => ({
      ...prev,

      [workId]:
        ((prev[workId] || 0) - 1 + mediaLength) % mediaLength,
    }));

  };
  // SELECT MULTIPLE IMAGES

  const handleImageChange = (e) => {

    const files = Array.from(e.target.files || []);

    setWorkImages(files);

  };

  const handleDeleteWork = async (workId) => {

  const confirmDelete = window.confirm(
    "Are you sure you want to delete this work? All videos and images of this work will also be deleted."
  );

  if (!confirmDelete) {
    return;
  }


  try {

    const token = localStorage.getItem("token");


    await axios.delete(
      `http://localhost:5050/api/creators/me/works/${workId}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );


    // Remove work from UI

    setWorks((prev) =>
      prev.filter((work) => work._id !== workId)
    );


    // Close menu

    setOpenMenu(null);


  } catch (error) {

    console.log(
      "Error deleting work:",
      error
    );


    setError(
      error.response?.data?.message ||
      "Failed to delete work."
    );

  }

};

  // CREATE NEW WORK

  const handleCreateWork = async (e) => {

    e.preventDefault();

    if (!title.trim()) {

      setError("Please enter a work title.");
      return;

    }

    if (!workVideo && workImages.length === 0) {

      setError("Please upload at least one video or image.");
      return;

    }


    try {

      setUploading(true);
      setError("");

      const token = localStorage.getItem("token");

      const data = new FormData();

      data.append("title", title);
      data.append("description", description);
      data.append("price", price);

      // Add video

      if (workVideo) {

        data.append(
          "workVideo",
          workVideo
        );

      }


      // Add multiple images

      workImages.forEach((image) => {

        data.append(
          "workImages",
          image
        );

      });


      const response = await axios.post(
        "http://localhost:5050/api/creators/me/works",
        data,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );


      // Add new work to UI

      setWorks((prev) => [
        ...prev,
        response.data.work,
      ]);


      // Reset form

      setTitle("");
      setDescription("");
      setPrice("");
      setWorkVideo(null);
      setWorkImages([]);


      // Reset file inputs

      e.target.reset();


    } catch (error) {

      console.log("Error creating work:", error);

      setError(
        error.response?.data?.message ||
        "Failed to create work."
      );

    } finally {

      setUploading(false);

    }

  };


  return (

    <MainLayout>

      <section className="min-h-screen bg-gray-100 py-12 px-6">

        <div className="max-w-6xl mx-auto">


          {/* HEADER */}

          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">

            <div>

              <h1 className="text-3xl font-bold">
                My Works
              </h1>

              <p className="text-gray-500 mt-2">
                Manage your projects and showcase your work.
              </p>

            </div>


            <Link
              to="/creator/dashboard"
              className="bg-white border border-gray-300 px-5 py-3 rounded-xl hover:bg-gray-50 transition"
            >
              ← Dashboard
            </Link>

          </div>



          {/* CREATE WORK */}

          <div className="bg-white rounded-2xl shadow-lg p-8 mt-8">

            <h2 className="text-2xl font-bold mb-6">
              Create New Work
            </h2>


            <form
              onSubmit={handleCreateWork}
              className="space-y-6"
            >


              {/* WORK TITLE */}

              <div>

                <label className="block font-medium mb-2">
                  Work Title
                </label>

                <input
                  type="text"
                  value={title}
                  onChange={(e) =>
                    setTitle(e.target.value)
                  }
                  placeholder="e.g. Modern House Design"
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                />

              </div>
              {/* Work Description */}

              <div>

                <label className="block font-medium mb-2">
                  Description
                </label>

                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows="4"
                  placeholder="Explain your work, materials used, and what you created..."
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none resize-none focus:ring-2 focus:ring-blue-500"
                />

              </div>


              {/* Project Cost */}

              <div>

                <label className="block font-medium mb-2">
                  Project Cost (₹)
                </label>

                <input
                  type="number"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  placeholder="e.g. 80000"
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                />

              </div>



              {/* VIDEO */}

              <div>

                <label className="block font-medium mb-2">
                  Work Video
                </label>

                <input
                  type="file"
                  accept="video/*"
                  onChange={(e) =>
                    setWorkVideo(e.target.files[0] || null)
                  }
                  className="w-full border border-gray-300 rounded-xl p-3"
                />

                {workVideo && (

                  <p className="text-green-600 text-sm mt-2">
                    ✓ {workVideo.name}
                  </p>

                )}

                <p className="text-gray-500 text-sm mt-2">
                  Add a video of this work.
                </p>

              </div>



              {/* MULTIPLE IMAGES */}

              {/* Work Images */}

              <div>

                <label className="block font-medium mb-2">
                  Work Images
                </label>

                <input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleImageChange}
                  className="w-full border border-gray-300 rounded-xl p-3"
                />


                {workImages.length > 0 && (

                  <div className="mt-5">

                    <p className="text-green-600 text-sm mb-4">
                      ✓ {workImages.length} image(s) selected
                    </p>


                    <div className="grid grid-cols-2 md:grid-cols-3 gap-6">

                      {workImages.map((image, index) => (

                        <div
                          key={index}
                          className="bg-gray-50 border border-gray-200 rounded-2xl p-3"
                        >

                          {/* Image */}

                          <img
                            src={URL.createObjectURL(image)}
                            alt={`Work ${index + 1}`}
                            className="w-full h-44 object-cover rounded-xl"
                          />


                          {/* Image number */}

                          <p className="text-sm text-gray-600 mt-3 truncate">
                            {index + 1}. {image.name}
                          </p>


                          {/* Remove button */}

                          <button
                            type="button"
                            onClick={() => {

                              setWorkImages((prev) =>
                                prev.filter((_, i) => i !== index)
                              );

                            }}
                            className="w-full mt-3 border border-red-500 text-red-500 py-2 rounded-lg font-medium hover:bg-red-50 transition"
                          >
                            Remove Image
                          </button>

                        </div>

                      ))}

                    </div>

                  </div>

                )}

              </div>



              {/* ERROR */}

              {error && (

                <p className="text-red-500">
                  {error}
                </p>

              )}



              {/* CREATE BUTTON */}

              <button
                type="submit"
                disabled={uploading}
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-semibold transition disabled:opacity-60"
              >

                {uploading
                  ? "Creating Work..."
                  : "+ Create Work"
                }

              </button>

            </form>

          </div>



          {/* EXISTING WORKS */}

          {/* EXISTING WORKS */}

          <div className="mt-10">

            <h2 className="text-2xl font-bold mb-6">
              Your Works
            </h2>


            {loading ? (

              <div className="bg-white rounded-2xl p-10 text-center">
                Loading works...
              </div>

            ) : works.length === 0 ? (

              <div className="bg-white rounded-2xl p-10 text-center text-gray-500">
                You haven't created any works yet.
              </div>

            ) : (

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

                {works.map((work) => {

                  const currentIndex =
                    currentIndexes[work._id] || 0;

                  const currentMedia =
                    work.media?.[currentIndex];


                  return (

                    <div
                      key={work._id}
                      className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition"
                    >


                      {/* MEDIA SLIDER */}

                      <div className="relative bg-black aspect-square">

                        {currentMedia && (

                          currentMedia.type === "video" ? (

                            <video
                              src={currentMedia.url}
                              controls
                              className="w-full h-full object-cover"
                            />

                          ) : (

                            <img
                              src={currentMedia.url}
                              alt={work.title}
                              className="w-full h-full object-cover"
                            />

                          )

                        )}


                        {/* PREVIOUS BUTTON */}

                        {work.media?.length > 1 && (

                          <button
                            type="button"
                            onClick={() =>
                              previousMedia(
                                work._id,
                                work.media.length
                              )
                            }
                            className="absolute left-3 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white w-10 h-10 rounded-full flex items-center justify-center text-2xl transition"
                          >
                            ‹
                          </button>

                        )}


                        {/* NEXT BUTTON */}

                        {work.media?.length > 1 && (

                          <button
                            type="button"
                            onClick={() =>
                              nextMedia(
                                work._id,
                                work.media.length
                              )
                            }
                            className="absolute right-3 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white w-10 h-10 rounded-full flex items-center justify-center text-2xl transition"
                          >
                            ›
                          </button>

                        )}


                        {/* DOT INDICATORS */}

                        {work.media?.length > 1 && (

                          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2">

                            {work.media.map((_, index) => (

                              <span
                                key={index}
                                className={`w-2.5 h-2.5 rounded-full transition ${currentIndex === index
                                    ? "bg-white"
                                    : "bg-white/40"
                                  }`}
                              />

                            ))}

                          </div>

                        )}

                      </div>


                     {/* WORK INFORMATION */}
                     
                      <div className="p-5">

                        {/* Title + Three Dot Menu */}

                        <div className="flex items-start justify-between gap-4">

                          <h3 className="text-xl font-bold text-gray-900">
                            {work.title}
                          </h3>


                          {/* Three Dots */}

                          <div className="relative">

                            <button
                              type="button"
                              onClick={() =>
                                setOpenMenu(
                                  openMenu === work._id
                                    ? null
                                    : work._id
                                )
                              }
                              className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-gray-100 transition text-xl text-gray-600"
                            >
                              ⋮
                            </button>


                            {/* Dropdown Menu */}

                            {openMenu === work._id && (

                              <div className="absolute right-0 top-10 w-36 bg-white border border-gray-200 rounded-xl shadow-lg z-20 overflow-hidden">

                                <button
                                  type="button"
                                  onClick={() =>
                                    handleDeleteWork(work._id)
                                  }
                                  className="w-full text-left px-4 py-3 text-red-600 hover:bg-red-50 transition"
                                >
                                  Delete Work
                                </button>

                              </div>

                            )}

                          </div>

                        </div>


                        {/* Description */}

                        <p className="text-gray-600 mt-3 leading-6">
                          {work.description}
                        </p>


                        {/* Project Cost */}

                        <p className="mt-4 font-semibold text-blue-600">
                          💰 Project Cost: ₹{work.price}
                        </p>

                      </div>

                    </div>

                  );

                })}

              </div>

            )}

          </div>


        </div>

      </section>

    </MainLayout>

  );

}

export default CreatorWorks;