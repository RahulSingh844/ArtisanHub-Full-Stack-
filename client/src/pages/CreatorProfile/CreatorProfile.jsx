import MainLayout from "../../components/layout/MainLayout";
import reviews from "../../data/reviews";
import ReviewCard from "../../components/reviews/ReviewCard";

import { Link, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";


function CreatorProfile() {

  const { id } = useParams();


  const [creator, setCreator] = useState(null);
  const [error, setError] = useState(false);


  // Current media index for each work

  const [currentIndexes, setCurrentIndexes] = useState({});



  // Fetch creator from backend

  useEffect(() => {

    const getCreator = async () => {

      try {

        const response = await axios.get(
          `http://localhost:5050/api/creators/${id}`
        );

        setCreator(response.data);

      } catch (error) {

        console.log(
          "Error fetching creator:",
          error
        );

        setError(true);

      }

    };

    getCreator();

  }, [id]);



  // Go to next media

  const nextMedia = (workId, mediaLength) => {

    setCurrentIndexes((prev) => ({

      ...prev,

      [workId]:
        ((prev[workId] || 0) + 1) % mediaLength,

    }));

  };



  // Go to previous media

  const previousMedia = (workId, mediaLength) => {

    setCurrentIndexes((prev) => ({

      ...prev,

      [workId]:
        ((prev[workId] || 0) - 1 + mediaLength) %
        mediaLength,

    }));

  };



  // Loading

  if (!creator && !error) {

    return (

      <MainLayout>

        <div className="min-h-screen flex items-center justify-center">

          <h1 className="text-2xl font-bold">
            Loading...
          </h1>

        </div>

      </MainLayout>

    );

  }



  // Creator not found

  if (error || !creator) {

    return (

      <MainLayout>

        <div className="min-h-screen flex items-center justify-center">

          <h1 className="text-2xl font-bold">
            Creator not found
          </h1>

        </div>

      </MainLayout>

    );

  }



  return (

    <MainLayout>

      <section className="bg-gray-100 min-h-screen pb-12">



        {/* Cover Image */}

        <div className="h-72 rounded-b-3xl overflow-hidden">

          <img
            src={
              creator.coverImage?.url ||
              "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d"
            }
            alt="Creator Cover"
            className="w-full h-full object-cover"
          />

        </div>



        {/* Profile Card */}

        <div className="max-w-5xl mx-auto px-6 relative z-10">

          <div className="bg-white rounded-2xl shadow-lg -mt-16 p-8">



            <div className="flex flex-col md:flex-row items-center md:items-start gap-8">



              {/* Profile Photo */}

              <div>

                <img
                  src={creator.image?.url}
                  alt={creator.name}
                  className="w-48 h-48 rounded-full border-4 border-white shadow-lg object-cover"
                />

              </div>



              {/* Creator Info */}

              <div className="flex-1">

                <h1 className="text-4xl font-bold">
                  {creator.name}
                </h1>


                <p className="text-blue-600 font-semibold text-lg mt-2">
                  {creator.profession}
                </p>


                <span className="inline-block mt-3 bg-green-100 text-green-700 px-4 py-1 rounded-full font-medium">
                  ✔ Verified Creator
                </span>



                <div className="grid grid-cols-2 gap-4 mt-6 text-gray-700">

                  <p>
                    ⭐ {creator.rating} Rating
                  </p>


                  <p>
                    📍 {creator.city}
                  </p>


                  <p>
                    🛠️ {creator.experience} Years Experience
                  </p>


                  <p>
                    💰 Starting ₹{creator.price}
                  </p>

                </div>

              </div>

            </div>



            {/* About */}

            <div className="bg-gray-50 rounded-2xl mt-8 p-6">

              <h2 className="text-2xl font-bold mb-4">
                About Creator
              </h2>


              <p className="text-gray-600 leading-8">
                {creator.about}
              </p>

            </div>



            {/* Service Area */}

            <div className="mt-6">

              <h2 className="text-xl font-bold mb-2">
                Service Area
              </h2>


              <p className="text-gray-600">
                📍 {creator.serviceArea}
              </p>

            </div>



            {/* Contact */}

            <div className="flex flex-col items-center">

              <Link
                to="/chat"
                className="mt-8 bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl font-semibold transition"
              >
                Contact Creator
              </Link>

            </div>


          </div>

        </div>



        {/* My Works */}

        <div className="max-w-5xl mx-auto px-6 mt-12">

          <h2 className="text-3xl font-bold mb-8">
            My Works
          </h2>



          {!creator.works ||
          creator.works.length === 0 ? (

            <div className="bg-white rounded-2xl p-8 text-center text-gray-500">

              No works uploaded yet.

            </div>

          ) : (

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">


              {creator.works.map((work) => {

                const currentIndex =
                  currentIndexes[work._id] || 0;


                const currentMedia =
                  work.media?.[currentIndex];


                return (

                  <div
                    key={work._id}
                    className="bg-white rounded-2xl shadow-lg overflow-hidden"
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



                      {/* Previous Button */}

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



                      {/* Next Button */}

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



                      {/* Dots */}

                      {work.media?.length > 1 && (

                        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2">

                          {work.media.map(
                            (_, index) => (

                              <span
                                key={index}
                                className={`w-2.5 h-2.5 rounded-full transition ${
                                  currentIndex === index
                                    ? "bg-white"
                                    : "bg-white/40"
                                }`}
                              />

                            )
                          )}

                        </div>

                      )}

                    </div>



                    {/* Work Information */}

                    <div className="p-5">


                      {/* Work Title */}

                      <h3 className="text-xl font-bold text-gray-900">

                        {work.title}

                      </h3>



                      {/* Work Description */}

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



        {/* Customer Reviews */}

        <div className="max-w-5xl mx-auto px-6 mt-12">

          <div className="bg-white rounded-2xl shadow-lg p-8">

            <h2 className="text-3xl font-bold mb-8">
              Customer Reviews
            </h2>


            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-9">

              {reviews.map((review) => (

                <ReviewCard
                  key={review.id}
                  {...review}
                />

              ))}

            </div>

          </div>

        </div>


      </section>

    </MainLayout>

  );

}


export default CreatorProfile;