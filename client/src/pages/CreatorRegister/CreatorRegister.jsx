import MainLayout from "../../components/layout/MainLayout";
import { useAuth } from "../../context/AuthContext";
import { useState } from "react";
import axios from "axios";

function CreatorRegister() {

  const { refreshUser } = useAuth();

  const [error, setError] = useState("");

  const [workImages, setWorkImages] = useState([]);


  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    city: "",
    profession: "",
    experience: "",
    price: "",
    serviceArea: "",
    about: "",
    profilePhoto: null,
    workVideo: null,
    videoTitle: "",
    workDescription: "",
    workPrice: "",
  });


  // Handle normal input changes

  const handleChange = (e) => {

    const {
      name,
      value,
      files
    } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: files ? files[0] : value,
    }));

  };


  // Handle multiple work images

  const handleWorkImagesChange = (e) => {

    const files = Array.from(
      e.target.files || []
    );

    if (files.length > 10) {

      setError(
        "You can select maximum 10 images."
      );

      return;

    }

    setError("");

    setWorkImages(files);

  };


  // Remove selected image

  const removeWorkImage = (index) => {

    setWorkImages((prev) =>
      prev.filter(
        (_, i) => i !== index
      )
    );

  };


  // Submit creator form

  const handleSubmit = async (e) => {

    e.preventDefault();


    // Validate creator information

    if (
      !formData.name ||
      !formData.email ||
      !formData.phone ||
      !formData.city ||
      !formData.profession ||
      !formData.experience ||
      !formData.price ||
      !formData.serviceArea ||
      !formData.about ||
      !formData.profilePhoto
    ) {

      setError(
        "Please fill all the required fields."
      );

      return;

    }


    // Validate first work information

    if (
      !formData.videoTitle ||
      !formData.workDescription ||
      !formData.workPrice ||
      !formData.workVideo
    ) {

      setError(
        "Please fill all the First Work fields."
      );

      return;

    }


    // Get JWT token

    const token =
      localStorage.getItem("token");


    if (!token) {

      setError(
        "Please login before becoming a creator."
      );

      return;

    }


    try {

      setError("");


      // Create FormData

      const data =
        new FormData();


      // Creator information

      data.append(
        "name",
        formData.name
      );

      data.append(
        "email",
        formData.email
      );

      data.append(
        "phone",
        formData.phone
      );

      data.append(
        "city",
        formData.city
      );

      data.append(
        "profession",
        formData.profession
      );

      data.append(
        "experience",
        formData.experience
      );

      data.append(
        "price",
        formData.price
      );

      data.append(
        "serviceArea",
        formData.serviceArea
      );

      data.append(
        "about",
        formData.about
      );


      // Profile photo

      data.append(
        "profilePhoto",
        formData.profilePhoto
      );


      // First work video

      data.append(
        "workVideo",
        formData.workVideo
      );


      // First work title

      data.append(
        "videoTitle",
        formData.videoTitle
      );


      // First work description

      data.append(
        "workDescription",
        formData.workDescription
      );


      // First work project cost

      data.append(
        "workPrice",
        formData.workPrice
      );


      // First work images

      workImages.forEach((image) => {

        data.append(
          "workImages",
          image
        );

      });


      console.log(
        "Selected work images:",
        workImages
      );


      // Send form to backend

      const response =
        await axios.post(

          "http://localhost:5050/api/creators",

          data,

          {
            headers: {
              Authorization:
                `Bearer ${token}`,
            },
          }

        );


      console.log(
        "Creator created:",
        response.data
      );


      // Refresh logged-in user

      await refreshUser();


      // Reset form

      setFormData({

        name: "",
        email: "",
        phone: "",
        city: "",
        profession: "",
        experience: "",
        price: "",
        serviceArea: "",
        about: "",
        profilePhoto: null,
        workVideo: null,
        videoTitle: "",
        workDescription: "",
        workPrice: "",

      });


      setWorkImages([]);

      setError("");


      // Reset actual file inputs

      e.target.reset();


      alert(
        "Creator registration submitted successfully!"
      );


    } catch (error) {

      console.log(
        "FULL ERROR:",
        error
      );

      setError(
        error.response?.data?.message ||
        error.message ||
        "Failed to register creator."
      );

    }

  };


  return (

    <MainLayout>

      <section className="min-h-screen bg-gray-100 py-12 px-4">

        <div className="max-w-5xl mx-auto bg-white rounded-3xl shadow-2xl p-10">


          {/* Heading */}

          <div className="text-center">

            <h1 className="text-5xl font-extrabold text-gray-900">
              Become a Creator
            </h1>

            <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
              Join ArtisanHub and showcase your work to thousands of customers.
              Your profile will be reviewed by our admin before it goes live.
            </p>


            <div className="flex flex-wrap justify-center gap-4 mt-8">

              <div className="bg-blue-100 text-blue-700 px-4 py-2 rounded-full font-medium">
                ✔ Admin Verified
              </div>

              <div className="bg-green-100 text-green-700 px-4 py-2 rounded-full font-medium">
                ✔ Trusted Platform
              </div>

              <div className="bg-purple-100 text-purple-700 px-4 py-2 rounded-full font-medium">
                ✔ Get More Customers
              </div>

            </div>

          </div>



          {/* Form */}

          <form
            onSubmit={handleSubmit}
            className="mt-12"
          >


            {/* Personal Information */}

            <div className="border-b pb-6 mb-8">

              <h2 className="text-3xl font-bold">
                Personal Information
              </h2>

              <p className="text-gray-500 mt-2">
                Tell us about yourself.
              </p>

            </div>


            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">


              {/* Name */}

              <div>

                <label className="block font-medium mb-2">
                  Full Name
                </label>

                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                />

              </div>


              {/* Email */}

              <div>

                <label className="block font-medium mb-2">
                  Email
                </label>

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                />

              </div>


              {/* Phone */}

              <div>

                <label className="block font-medium mb-2">
                  Phone Number
                </label>

                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Enter phone number"
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                />

              </div>


              {/* City */}

              <div>

                <label className="block font-medium mb-2">
                  City
                </label>

                <input
                  type="text"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  placeholder="Enter your city"
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                />

              </div>

            </div>



            {/* Professional Information */}

            <div className="border-b pb-6 mb-8 mt-12">

              <h2 className="text-3xl font-bold">
                🛠 Professional Information
              </h2>

              <p className="text-gray-500 mt-2">
                Tell customers about your profession.
              </p>

            </div>


            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">


              {/* Profession */}

              <div>

                <label className="block font-medium mb-2">
                  Profession
                </label>

                <select
                  name="profession"
                  value={formData.profession}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                >

                  <option value="">
                    Select Profession
                  </option>

                  <option value="Wall Painter">
                    Wall Painter
                  </option>

                  <option value="Carpenter">
                    Carpenter
                  </option>

                  <option value="Interior Designer">
                    Interior Designer
                  </option>

                  <option value="Electrician">
                    Electrician
                  </option>

                  <option value="Plumber">
                    Plumber
                  </option>

                  <option value="Tailor">
                    Tailor
                  </option>

                  <option value="House Designer">
                    House Designer
                  </option>

                </select>

              </div>


              {/* Experience */}

              <div>

                <label className="block font-medium mb-2">
                  Experience (Years)
                </label>

                <input
                  type="number"
                  name="experience"
                  value={formData.experience}
                  onChange={handleChange}
                  placeholder="e.g. 5"
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                />

              </div>


              {/* Starting Price */}

              <div>

                <label className="block font-medium mb-2">
                  Starting Price (₹)
                </label>

                <input
                  type="number"
                  name="price"
                  value={formData.price}
                  onChange={handleChange}
                  placeholder="e.g. 5000"
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                />

              </div>


              {/* Service Area */}

              <div>

                <label className="block font-medium mb-2">
                  Service Area
                </label>

                <input
                  type="text"
                  name="serviceArea"
                  value={formData.serviceArea}
                  onChange={handleChange}
                  placeholder="Moradabad, Delhi NCR"
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                />

              </div>

            </div>



            {/* About */}

            <div className="mt-12">

              <h2 className="text-3xl font-bold mb-6">
                📝 About Yourself
              </h2>

              <textarea
                name="about"
                value={formData.about}
                onChange={handleChange}
                rows="5"
                placeholder="Describe your work experience, skills and services..."
                className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none resize-none focus:ring-2 focus:ring-blue-500"
              ></textarea>

            </div>



            {/* First Work */}

            <div className="mt-12">

              <h2 className="text-3xl font-bold mb-6">
                🏠 First Work
              </h2>


              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">


                {/* Profile Photo */}

                <div>

                  <label className="block font-medium mb-2">
                    Profile Photo
                  </label>

                  <input
                    type="file"
                    name="profilePhoto"
                    accept="image/*"
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded-xl p-3"
                  />

                </div>



                {/* Work Title */}

                <div>

                  <label className="block font-medium mb-2">
                    Work Title
                  </label>

                  <input
                    type="text"
                    name="videoTitle"
                    value={formData.videoTitle}
                    onChange={handleChange}
                    placeholder="e.g. Modern Kitchen Interior Design"
                    className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                  />

                </div>



                {/* Work Description */}

                <div className="md:col-span-2">

                  <label className="block font-medium mb-2">
                    Work Description
                  </label>

                  <textarea
                    name="workDescription"
                    value={formData.workDescription}
                    onChange={handleChange}
                    rows="4"
                    placeholder="Explain this work, materials used, what you created, etc."
                    className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none resize-none focus:ring-2 focus:ring-blue-500"
                  ></textarea>

                </div>



                {/* Project Cost */}

                <div>

                  <label className="block font-medium mb-2">
                    Project Cost (₹)
                  </label>

                  <input
                    type="number"
                    name="workPrice"
                    value={formData.workPrice}
                    onChange={handleChange}
                    placeholder="e.g. 80000"
                    className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                  />

                </div>



                {/* Work Video */}

                <div>

                  <label className="block font-medium mb-2">
                    Work Video
                  </label>

                  <input
                    type="file"
                    name="workVideo"
                    accept="video/*"
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded-xl p-3"
                  />

                </div>



                {/* Work Images */}

                <div className="md:col-span-2">

                  <label className="block font-medium mb-2">
                    Work Images
                  </label>

                  <input
                    type="file"
                    name="workImages"
                    accept="image/*"
                    multiple
                    onChange={handleWorkImagesChange}
                    className="w-full border border-gray-300 rounded-xl p-3"
                  />

                  <p className="text-gray-500 text-sm mt-2">
                    Select up to 10 images for this work.
                  </p>


                  {/* Selected Images */}

                  {workImages.length > 0 && (

                    <div className="mt-5">

                      <p className="text-green-600 text-sm mb-4">
                        ✓ {workImages.length} image(s) selected
                      </p>


                      <div className="grid grid-cols-2 md:grid-cols-4 gap-5">

                        {workImages.map(
                          (image, index) => (

                            <div
                              key={index}
                              className="bg-gray-50 border border-gray-200 rounded-2xl p-3"
                            >

                              <img
                                src={URL.createObjectURL(image)}
                                alt={`Work ${index + 1}`}
                                className="w-full h-36 object-cover rounded-xl"
                              />


                              <p className="text-sm text-gray-600 mt-3 truncate">
                                {image.name}
                              </p>


                              <button
                                type="button"
                                onClick={() =>
                                  removeWorkImage(index)
                                }
                                className="w-full mt-3 border border-red-500 text-red-500 py-2 rounded-lg font-medium hover:bg-red-50 transition"
                              >
                                Remove Image
                              </button>

                            </div>

                          )
                        )}

                      </div>

                    </div>

                  )}

                </div>

              </div>

            </div>



            {/* Submit */}

            <div className="mt-12 text-center">

              {error && (

                <p className="text-red-500 text-center mb-4">
                  {error}
                </p>

              )}


              <button
                type="submit"
                className="bg-blue-600 hover:bg-blue-700 transition text-white font-semibold px-10 py-4 rounded-xl"
              >
                Submit for Admin Approval
              </button>

            </div>


          </form>

        </div>

      </section>

    </MainLayout>

  );

}

export default CreatorRegister;