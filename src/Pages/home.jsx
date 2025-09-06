import React, { useEffect, useState, useRef } from "react";

const HomePage = () => {
  const firstRowBoxes = [
    { title: "1", description: "Fast performance and speed." },
    { title: "2", description: "Easy collaboration tools." },
    { title: "3", description: "Secure and reliable platform." },
    { title: "4", description: "Customizable features for teams." },
  ];

  const secondRowBoxes = [
    { title: "5", description: "24/7 customer support." },
    { title: "6", description: "Analytics and insights." },
    { title: "7", description: "Integration with popular apps." },
    { title: "8", description: "Scalable for businesses of any size." },
  ];

  const snakeNumbers = [
    { value: "1000+", top: "10%", left: "10%" },
    { value: "750+", top: "40%", left: "35%" },
    { value: "500+", top: "70%", left: "60%" },
    { value: "250+", top: "90%", left: "85%" },
  ];

  // Scroll animations
  const [scale, setScale] = useState(1);
  const [translateY, setTranslateY] = useState(0);
  const [clipPercentage, setClipPercentage] = useState(0);
  const [hoveredBox, setHoveredBox] = useState(null);

  const raceRef = useRef(null);
  const bannerRef = useRef(null);

  const boxAssets = {
    A: { background: "/images/Abackground.jpg", centerImage: "/images/imageA.png" },
    B: { background: "/images/Bbackground.jpg", centerImage: "/images/imageB.png" },
    C: { background: "/images/Cbackground.jpg", centerImage: "/images/imageC.png" },
    D: { background: "/images/Dbackground.jpg", centerImage: "/images/imageD.png" },
    E: { background: "/images/Ebackground.jpg", centerImage: "/images/imageE.png" },
    F: { background: "/images/Fbackground.jpg", centerImage: "/images/imageF.png" },
  };

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      // About the Race animation
      if (raceRef.current) {
        const sectionTop = raceRef.current.offsetTop;
        const sectionHeight = raceRef.current.offsetHeight;
        const windowHeight = window.innerHeight;

        const distance = currentScrollY + windowHeight - sectionTop;
        const percentage = Math.min(
          Math.max(distance / (sectionHeight + windowHeight), 0),
          1
        );

        setScale(1 + 0.2 * percentage);
        setTranslateY(-50 * percentage);
      }

      // Circle-to-rounded background animation
      if (bannerRef.current) {
        const sectionTop = bannerRef.current.offsetTop;
        const sectionHeight = bannerRef.current.offsetHeight;
        const windowHeight = window.innerHeight;

        const distance = currentScrollY + windowHeight - sectionTop;
        const percentage = Math.min(
          Math.max(distance / (sectionHeight + windowHeight), 0),
          1
        );

        setClipPercentage(percentage);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="w-full">
      {/* Hero Section */}
      <div className="w-full h-screen relative">
        <nav className="fixed top-6 left-1/2 -translate-x-1/2 w-[90%] md:w-[70%] bg-orange-500 text-white px-10 py-4 rounded-2xl shadow-lg z-50 flex justify-center">
          <span className="text-lg font-medium">Home</span>
        </nav>

        <div
          className="h-screen w-full bg-cover bg-center flex items-center px-8 md:px-20 relative"
          style={{ backgroundImage: "url('/images/banner.jpg')" }}
        >
          <div className="absolute inset-0 bg-black/40"></div>
          <div className="relative z-10 text-left space-y-6 max-w-xl">
            <h1 className="text-white text-6xl md:text-7xl font-bold leading-tight">
              Welcome to <br /> Our Website
            </h1>
            <p className="text-white text-xl md:text-2xl leading-relaxed">
              Excellence comes from attention to detail, collaboration, and passion.
            </p>
            <button className="bg-pink-500 hover:bg-green-400 text-white text-lg md:text-xl font-semibold px-8 py-3 rounded-full shadow-md transition-colors duration-300">
              Get Started
            </button>
          </div>
        </div>
      </div>
{/* Feature Section */}
<section className="w-full py-32 bg-gradient-to-b from-white via-red-100 to-white">
  <div className="max-w-7xl mx-auto px-10 space-y-20">
    <h2 className="text-3xl font-bold text-center mb-8">
      Fast, Secure, and Reliable Solutions
    </h2>

    <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
      {firstRowBoxes.map((box, index) => (
        <div
          key={index}
          className={`
            bg-white text-black p-10 rounded-[2rem] shadow-lg border-2 border-black 
            flex flex-col justify-start items-start 
            h-43 md:h-36 lg:h-36
            transform transition-transform duration-700
            ${
              index === 0
                ? "hover:-translate-x-3 hover:scale-105" // top row left side moves left
                : index === firstRowBoxes.length - 1
                ? "hover:translate-x-3 hover:scale-105" // top row right side moves right
                : "hover:translate-y-2 hover:scale-105" // middle boxes just move up slightly
            }
          `}
        >
          <h2 className="text-3xl font-bold mb-4">{box.title}</h2>
          <p className="text-left text-gray-700">{box.description}</p>
        </div>
      ))}
    </div>

    <h2 className="text-3xl font-bold text-center mb-8">
      Tools Designed to Boost Your Productivity
    </h2>

    <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
      {secondRowBoxes.map((box, index) => (
        <div
          key={index}
          className="bg-white text-black p-10 rounded-[2rem] shadow-lg border-2 border-black transform transition-transform duration-700 hover:-translate-y-2 hover:scale-105 flex flex-col justify-start items-start h-43 md:h-36 lg:h-36"
        >
          <h2 className="text-3xl font-bold mb-4">{box.title}</h2>
          <p className="text-left text-gray-700">{box.description}</p>
        </div>
      ))}
    </div>
  </div>
</section>


      {/* Snake Line Section */}
<section className="w-full py-20 sm:py-48 bg-gradient-to-b from-green-200 via-red-200 to-purple-200 relative overflow-hidden">
  <div className="max-w-7xl mx-auto px-4 sm:px-10 relative">
    {/* Title moves up only on mobile */}
    <h2 className="text-3xl sm:text-5xl font-bold text-center -mt-12 sm:mt-0 mb-7 sm:mb-12">
      Our Achievements
    </h2>

    <svg className="w-full h-48 sm:h-96" viewBox="0 0 1000 400" preserveAspectRatio="none">
      <path
        d="M0,50 C150,150 350,-50 500,100 C650,250 850,150 1000,200"
        stroke="#111"
        strokeWidth="3"
        fill="transparent"
        strokeDasharray="8 8"
      />
    </svg>

    {snakeNumbers.map((num, i) => (
      <div
        key={i}
        style={{
          position: "absolute",
          top: num.top,
          left: num.left,
          transform: "translate(-50%, -50%)",
        }}
        className="flex flex-col items-center animate-bounce"
      >
        <span className="text-2xl sm:text-5xl font-extrabold text-gray-800">{num.value}</span>
        <span className="text-yellow-400 text-xl sm:text-3xl animate-pulse">⭐</span>
      </div>
    ))}
  </div>
</section>

     {/* Banner + Middle Image Section */}
<section
  className="w-100 relative py-20 sm:py-48 bg-cover bg-center overflow-hidden"
  style={{ backgroundImage: "url('/images/banner1.jpg')" }}
>
  {/* Overlay */}
  <div className="absolute inset-0 bg-black/10"></div>

  <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-10 flex flex-col items-center space-y-10 sm:space-y-16 text-center">
    {/* Title */}
    <h2 className="text-3xl sm:text-6xl md:text-7xl font-bold text-white animate-fadeInDown">
      Inspiring Projects
    </h2>

    {/* Description */}
    <p className="text-base sm:text-xl md:text-2xl text-white max-w-lg sm:max-w-3xl animate-fadeInDown delay-200">
      We create meaningful solutions that inspire and transform industries.
    </p>

    {/* Middle Image Container */}
    <div className="relative w-full sm:w-2/3 lg:w-1/2 flex justify-center">
      {/* Left Labels */}
      <div className="absolute -left-20 sm:-left-64 top-1/4 flex flex-col space-y-4 sm:space-y-6">
        {["Innovative Design", "Optimized Workflow", "Cross-Platform Ready"].map((text, idx) => (
          <div
            key={idx}
            className={`flex flex-col items-start animate-slideInLeft delay-${idx * 200}`}
          >
            <span className="text-sm sm:text-base text-white font-semibold flex items-center space-x-2">
              <span className="text-green-400 animate-fadeIn">✔</span>
              <span>{text}</span>
            </span>
            <span className="border-t border-white w-30 sm:w-48 mt-1"></span>
          </div>
        ))}
      </div>

      {/* Main Image */}
      <div className="relative w-30 sm:w-full rounded-2xl shadow-1xl animate-fadeIn">
        <img
          src="/images/midddle.svg"
          alt="Main"
          className="w-full rounded-3xl filter brightness-55"
        />

        {/* Inner Image */}
        <div className="absolute inset-0 flex justify-center items-center">
          <img
            src="/images/middle1.png"
            alt="Inner"
            className="w-20 h-20 sm:w-32 sm:h-32 md:w-40 md:h-40 rounded-full shadow-lg animate-pulse-slow"
          />
        </div>
      </div>

      {/* Right Labels */}
      <div className="absolute -right-20 sm:-right-64 top-1/4 flex flex-col space-y-4 sm:space-y-6 items-end">
        {["Scalable Solutions", "Real-Time Insights", "User-Friendly Interface"].map((text, idx) => (
          <div
            key={idx}
            className={`flex flex-col items-end animate-slideInRight delay-${idx * 200}`}
          >
            <span className="text-sm sm:text-base text-white font-semibold flex items-center space-x-2 justify-end">
              <span className="text-green-400 animate-fadeIn">✔</span>
              <span>{text}</span>
            </span>
            <span className="border-t border-white w-30 sm:w-48 mt-1"></span>
          </div>
        ))}
      </div>
    </div>

    {/* Button Below Main Image */}
    <button className="bg-green-400 text-sm sm:text-base md:text-lg text-white font-semibold px-6 sm:px-8 py-3 sm:py-4 rounded-full shadow-lg hover:bg-green-500 transition-colors duration-300 animate-fadeInUp delay-400">
      Create Now!
    </button>
  </div>

  {/* Animation CSS */}
  <style>
    {`
      @keyframes fadeInDown {
        0% { opacity: 0; transform: translateY(-20px); }
        100% { opacity: 1; transform: translateY(0); }
      }
      @keyframes fadeInUp {
        0% { opacity: 0; transform: translateY(20px); }
        100% { opacity: 1; transform: translateY(0); }
      }
      @keyframes fadeIn {
        0% { opacity: 0; }
        100% { opacity: 1; }
      }
      @keyframes slideInLeft {
        0% { opacity: 0; transform: translateX(-100px); }
        100% { opacity: 1; transform: translateX(0); }
      }
      @keyframes slideInRight {
        0% { opacity: 0; transform: translateX(100px); }
        100% { opacity: 1; transform: translateX(0); }
      }
      @keyframes pulseSlow {
        0%, 100% { transform: scale(1); }
        50% { transform: scale(1.05); }
      }

      .animate-fadeInDown { animation: fadeInDown 1s ease-out forwards; }
      .animate-fadeInUp { animation: fadeInUp 1s ease-out forwards; }
      .animate-fadeIn { animation: fadeIn 1s ease-out forwards; }
      .animate-slideInLeft { animation: slideInLeft 1s ease-out forwards; }
      .animate-slideInRight { animation: slideInRight 1s ease-out forwards; }
      .animate-pulse-slow { animation: pulseSlow 3s ease-in-out infinite; }
      .delay-200 { animation-delay: 0.2s; }
      .delay-400 { animation-delay: 0.4s; }
    `}
  </style>
</section>

{/* Marquee Section */}
<section className="w-full bg-white py-6 overflow-hidden relative">
  <div className="flex animate-marquee whitespace-nowrap">
    {/* Duplicate items for continuous loop */}
    {[...Array(2)].map((_, loopIdx) => (
      <div key={loopIdx} className="flex items-center space-x-12">
        {Array(10)
          .fill(0)
          .map((_, idx) => (
            <div key={idx} className="flex items-center space-x-8">
              {/* Icon with light green color using filter */}
              <img
                src="/images/marque.svg"
                alt="Icon"
                className="w-12 h-12"
                style={{
                  filter:
                    "invert(66%) sepia(64%) saturate(457%) hue-rotate(84deg) brightness(94%) contrast(88%)",
                }}
              />
              {/* Text */}
              <span className="text-green-400 text-4xl font-semibold">
                HURDLES
              </span>
            </div>
          ))}
      </div>
    ))}
  </div>

  {/* CSS for continuous marquee animation */}
  <style>
    {`
      @keyframes marquee {
        0% { transform: translateX(0); }
        100% { transform: translateX(-100%); }
      }
      .animate-marquee {
        display: flex;
        animation: marquee 20s linear infinite;
      }
    `}
  </style>
</section>


      {/* About the Race Section */}
      <section
        ref={raceRef}
        className="w-full bg-gradient-to-b from-green-100 to-white py-32 relative overflow-hidden"
      >
        <div className="max-w-7xl mx-auto px-6 md:px-10 flex flex-col items-center space-y-12">
          <div className="text-center space-y-4">
            <h2 className="text-6xl md:text-7xl font-bold text-gray-800">About the Race</h2>
            <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
              This is a race of yourself to yourself. Fight the race! Develop the website. Complete the task. As a developer, it's Not That hard.
            </p>
          </div>

          <div className="w-full md:w-2/3 relative">
            <img
              src="/images/shadow.png"
              alt="Showcase"
              className="w-full rounded-3xl shadow-xl transform transition-transform duration-500 ease-out"
              style={{ transform: `scale(${scale}) translateY(${translateY}px)` }}
            />
          </div>
        </div>
      </section>

      {/* Circle-to-Rounded Background Section */}
      <section
        ref={bannerRef}
        className="relative w-full h-[900px] flex items-center p-15"
        style={{
          backgroundImage: "url('/images/circle.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          transition: "clip-path 1s ease-out",
          clipPath: `circle(${(1 - clipPercentage) * 50 + 50}% at 50% 50%)`,
        }}
      >
        <div className="absolute top-10 left-10 z-10 text-left text-white max-w-lg">
          <h2 className="text-5xl font-bold mb-4">Amazing Projects</h2>
          <p className="text-lg">
            Collaboration is the key to scaling great ideas.
          </p>
        </div>
      </section>

      {/* Interactive Left-Right Section */}
      <section className="w-full h-screen flex">
        {/* Left side */}
        <div
          className="flex-1 relative flex justify-center items-center overflow-hidden transition-all duration-500 bg-gray-200"
          style={{
            backgroundImage: `url(${
              hoveredBox
                ? boxAssets[hoveredBox].background
                : boxAssets.A.background
            })`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <img
            src={
              hoveredBox
                ? boxAssets[hoveredBox].centerImage
                : boxAssets.A.centerImage
            }
            alt="Center"
            className="w-96 h-96 animate-spin-slow drop-shadow-2xl"
          />
        </div>

        {/* Right side */}
        <div className="flex-1 bg-white flex flex-col justify-between items-center p-10">
          {/* 6 Boxes in 2 Rows */}
          <div className="grid grid-cols-3 gap-1 w-full mb-8">
            {Object.keys(boxAssets).slice(0, 6).map((box) => (
              <div
                key={box}
                onMouseEnter={() => setHoveredBox(box)}
                onMouseLeave={() => setHoveredBox(null)}
                className={`h-32 flex justify-center items-center text-2xl font-bold border-4 border-black rounded-2xl cursor-pointer transition-all duration-500 ${
                  hoveredBox === box ? "bg-white text-black scale-105" : "bg-black text-white"
                }`}
              >
                {box}
              </div>
            ))}
          </div>

          {/* Rectangle with Title + Description */}
          <div className="w-full flex-1 bg-black border-4 border-black rounded-2xl shadow-xl p-8 flex flex-col justify-center items-start">
            <h2 className="text-3xl font-bold text-white mb-4">
              A-Z PROJECT
            </h2>
            <p className="text-lg text-white">
              It’s over to you. Download our library of transparent video letters and add them to your next project.
            </p>
          </div>
        </div>
      </section>

    {/* Speakers Section */}
<section className="w-full py-32 bg-white">
  <div className="max-w-7xl mx-auto px-10">
    <h2 className="text-5xl font-bold text-center mb-16">Our Speakers</h2>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
      {/* Left Side Speakers */}
      <div className="space-y-8">
        {[
          { name: "Harry Williams", description: "Frontend Developer Extraordinaire", image: "/images/name1.jpg", linkedin: "#" },
          { name: "Veronika Zakharova", description: "UX Designer with a Vision", image: "/images/Veronika Zakharova.jpg", linkedin: "#" },
          { name: "Lissa Cross", description: "Fullstack Engineer", image: "/images/Lissa Cross.jpg", linkedin: "#" },
          { name: "Sheldon Smith", description: "AI Researcher", image: "/images/Sheldon Smith.jpg", linkedin: "#" },
        ].map((speaker, idx) => (
          <div key={idx} className="space-y-4">
            <div className="flex items-center justify-between space-x-6 p-4 rounded-xl shadow-md hover:shadow-xl transition transform hover:-translate-y-1 duration-500">
              {/* Image + Info */}
              <div className="flex items-start space-x-6">
                <img
                  src={speaker.image}
                  alt={speaker.name}
                  className="w-24 h-24 rounded-lg object-cover"
                />
                <div>
                  <h3 className="text-2xl font-bold">{speaker.name}</h3>
                  <p className="text-gray-700 mb-2">{speaker.description}</p>
                </div>
              </div>
              {/* LinkedIn button */}
              <a
                href={speaker.linkedin}
                target="_blank"
                rel="noreferrer"
                className="bg-black text-white px-4 py-2 rounded-md text-sm whitespace-nowrap hover:bg-gray-800 transition"
              >
                LinkedIn
              </a>
            </div>
            {/* Divider line */}
            <hr className="border-gray-900" />
          </div>
        ))}
      </div>

      {/* Right Side Speakers */}
      <div className="space-y-8">
        {[
          { name: "Akira Lee", description: "Cloud Solutions Architect", image: "/images/Akira Lee.jpg", linkedin: "#" },
          { name: "Ann Jacobs", description: "Data Scientist", image: "/images/Ann Jacobs.jpg", linkedin: "#" },
          { name: "Murty Yang", description: "Mobile App Developer", image: "/images/Murty Yang.jpg", linkedin: "#" },
          { name: "Jason Guhl", description: "Cybersecurity Expert", image: "/images/Jason Guhl.jpg", linkedin: "#" },
        ].map((speaker, idx) => (
          <div key={idx} className="space-y-4">
            <div className="flex items-center justify-between space-x-6 p-4 rounded-xl shadow-md hover:shadow-xl transition transform hover:-translate-y-1 duration-500">
              {/* Image + Info */}
              <div className="flex items-start space-x-6">
                <img
                  src={speaker.image}
                  alt={speaker.name}
                  className="w-24 h-24 rounded-lg object-cover"
                />
                <div>
                  <h3 className="text-2xl font-bold">{speaker.name}</h3>
                  <p className="text-gray-700 mb-2">{speaker.description}</p>
                </div>
              </div>
              {/* LinkedIn button */}
              <a
                href={speaker.linkedin}
                target="_blank"
                rel="noreferrer"
                className="bg-black text-white px-4 py-2 rounded-md text-sm whitespace-nowrap hover:bg-gray-800 transition"
              >
                LinkedIn
              </a>
            </div>
            {/* Divider line */}
            <hr className="border-gray-900" />
          </div>
        ))}
      </div>
    </div>
  </div>
</section>

   {/* Footer Section */}
<footer className="w-full bg-black text-white mt-16">
  <div className="max-w-7xl mx-auto px-10 py-24 flex flex-col md:flex-row justify-between">
    {/* Left Column */}
    <div className="flex flex-col space-y-6 md:flex-1">
      {/* Big Title */}
      <h2 className="text-5xl md:text-6xl font-bold leading-tight">
        Be the First to Receive the Latest News
      </h2>

      {/* Sign Up Button */}
      <button className="relative group bg-transparent border-2 border-white px-12 py-4 rounded-full text-white font-semibold flex items-center gap-2 w-max transition-all duration-300 hover:bg-white hover:text-black mt-4">
        Sign Up
        <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">→</span>
      </button>

      {/* Logo Image + Brington Text */}
      <div className="flex items-center gap-2 mt-4">
        <img
          src="/images/logo.svg"
          alt="Logo"
          className="h-11 object-contain filter invert brightness-200"
        />
        <span className="text-white text-lg md:text-x3 font-semibold">Brington</span>
      </div>
    </div>

    {/* Right Column */}
    <div className="flex flex-col md:flex-1 items-end mt-36 md:mt-40 space-y-12">
      {/* Navigation / Social / Contact */}
      <div className="flex flex-row gap-12">
        {/* Navigation */}
        <div className="space-y-2 text-right">
          <h3 className="font-semibold text-base">Navigation</h3>
          <ul className="space-y-1 text-sm">
            <li>Home</li>
            <li>About</li>
            <li>Contact</li>
          </ul>
        </div>

        {/* Social */}
        <div className="space-y-2 text-right">
          <h3 className="font-semibold text-base">Social</h3>
          <ul className="space-y-1 text-sm">
            <li>Facebook</li>
            <li>Instagram</li>
            <li>Youtube</li>
          </ul>
        </div>

        {/* Contact */}
        <div className="space-y-2 text-right">
          <h3 className="font-semibold text-base">Contact</h3>
          <ul className="space-y-1 text-sm">
            <li>info@mysite.com</li>
            <li>Tel. 123-456-7890</li>
          </ul>
        </div>
      </div>
    </div>
  </div>

  {/* Bottom Line with left/right text */}
  <div className="w-full border-t border-gray-500 mt-8 flex justify-between px-10 pt-4 pb-2 text-gray-400 text-xs">
    <span>© 2035 by Brington Inc</span>
    <span>Built with love and caffeine by YourTeam</span>
  </div>
</footer>

      {/* CSS for rotation */}
      <style>
        {`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
          .animate-spin-slow {
            animation: spin 10s linear infinite;
          }
        `}
      </style>
    </div>
  );
};

export default HomePage;
