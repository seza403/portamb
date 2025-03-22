"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { TypewriterEffect } from "@/components/ui/typewriter-effect";
import { BackgroundLines } from "@/components/ui/background-lines";
import { FloatingNav } from "@/components/ui/floating-navbar";
import { IconHome, IconMessage, IconUser } from "@tabler/icons-react";
import dynamic from "next/dynamic";
import { Timeline } from "@/components/ui/timeline";
import { BackgroundGradient } from "@/components/ui/background-gradient";
import { IconAppWindow } from "@tabler/icons-react";
import { CardBody, CardContainer, CardItem } from "@/components/ui/3d-card";
import Link from "next/link";
const World = dynamic(() => import("@/components/ui/globe").then((m) => m.World), {
  ssr: false,
});
 

export function GlobeDemo() {
  const globeConfig = {
    pointSize: 4,
    globeColor: "#062056",
    showAtmosphere: true,
    atmosphereColor: "#FFFFFF",
    atmosphereAltitude: 0.1,
    emissive: "#062056",
    emissiveIntensity: 0.1,
    shininess: 0.9,
    polygonColor: "rgba(255,255,255,0.7)",
    ambientLight: "#38bdf8",
    directionalLeftLight: "#ffffff",
    directionalTopLight: "#ffffff",
    pointLight: "#ffffff",
    arcTime: 1000,
    arcLength: 0.9,
    rings: 1,
    maxRings: 3,
    initialPosition: { lat: 22.3193, lng: 114.1694 },
    autoRotate: true,
    autoRotateSpeed: 0.5,
  };
  const colors = ["#06b6d4", "#3b82f6", "#6366f1"];
  const sampleArcs = [
    {
      order: 1,
      startLat: -19.885592,
      startLng: -43.951191,
      endLat: -22.9068,
      endLng: -43.1729,
      arcAlt: 0.1,
      color: colors[Math.floor(Math.random() * (colors.length - 1))],
    },
    {
      order: 1,
      startLat: 28.6139,
      startLng: 77.209,
      endLat: 3.139,
      endLng: 101.6869,
      arcAlt: 0.2,
      color: colors[Math.floor(Math.random() * (colors.length - 1))],
    },
    {
      order: 1,
      startLat: -19.885592,
      startLng: -43.951191,
      endLat: -1.303396,
      endLng: 36.852443,
      arcAlt: 0.5,
      color: colors[Math.floor(Math.random() * (colors.length - 1))],
    },
    {
      order: 2,
      startLat: 1.3521,
      startLng: 103.8198,
      endLat: 35.6762,
      endLng: 139.6503,
      arcAlt: 0.2,
      color: colors[Math.floor(Math.random() * (colors.length - 1))],
    },
    {
      order: 2,
      startLat: 51.5072,
      startLng: -0.1276,
      endLat: 3.139,
      endLng: 101.6869,
      arcAlt: 0.3,
      color: colors[Math.floor(Math.random() * (colors.length - 1))],
    },
    {
      order: 2,
      startLat: -15.785493,
      startLng: -47.909029,
      endLat: 36.162809,
      endLng: -115.119411,
      arcAlt: 0.3,
      color: colors[Math.floor(Math.random() * (colors.length - 1))],
    },
    {
      order: 3,
      startLat: -33.8688,
      startLng: 151.2093,
      endLat: 22.3193,
      endLng: 114.1694,
      arcAlt: 0.3,
      color: colors[Math.floor(Math.random() * (colors.length - 1))],
    },
    {
      order: 3,
      startLat: 21.3099,
      startLng: -157.8581,
      endLat: 40.7128,
      endLng: -74.006,
      arcAlt: 0.3,
      color: colors[Math.floor(Math.random() * (colors.length - 1))],
    },
    {
      order: 3,
      startLat: -6.2088,
      startLng: 106.8456,
      endLat: 51.5072,
      endLng: -0.1276,
      arcAlt: 0.3,
      color: colors[Math.floor(Math.random() * (colors.length - 1))],
    },
    {
      order: 4,
      startLat: 11.986597,
      startLng: 8.571831,
      endLat: -15.595412,
      endLng: -56.05918,
      arcAlt: 0.5,
      color: colors[Math.floor(Math.random() * (colors.length - 1))],
    },
    {
      order: 4,
      startLat: -34.6037,
      startLng: -58.3816,
      endLat: 22.3193,
      endLng: 114.1694,
      arcAlt: 0.7,
      color: colors[Math.floor(Math.random() * (colors.length - 1))],
    },
    {
      order: 4,
      startLat: 51.5072,
      startLng: -0.1276,
      endLat: 48.8566,
      endLng: -2.3522,
      arcAlt: 0.1,
      color: colors[Math.floor(Math.random() * (colors.length - 1))],
    },
    {
      order: 5,
      startLat: 14.5995,
      startLng: 120.9842,
      endLat: 51.5072,
      endLng: -0.1276,
      arcAlt: 0.3,
      color: colors[Math.floor(Math.random() * (colors.length - 1))],
    },
    {
      order: 5,
      startLat: 1.3521,
      startLng: 103.8198,
      endLat: -33.8688,
      endLng: 151.2093,
      arcAlt: 0.2,
      color: colors[Math.floor(Math.random() * (colors.length - 1))],
    },
    {
      order: 5,
      startLat: 34.0522,
      startLng: -118.2437,
      endLat: 48.8566,
      endLng: -2.3522,
      arcAlt: 0.2,
      color: colors[Math.floor(Math.random() * (colors.length - 1))],
    },
    {
      order: 6,
      startLat: -15.432563,
      startLng: 28.315853,
      endLat: 1.094136,
      endLng: -63.34546,
      arcAlt: 0.7,
      color: colors[Math.floor(Math.random() * (colors.length - 1))],
    },
    {
      order: 6,
      startLat: 37.5665,
      startLng: 126.978,
      endLat: 35.6762,
      endLng: 139.6503,
      arcAlt: 0.1,
      color: colors[Math.floor(Math.random() * (colors.length - 1))],
    },
    {
      order: 6,
      startLat: 22.3193,
      startLng: 114.1694,
      endLat: 51.5072,
      endLng: -0.1276,
      arcAlt: 0.3,
      color: colors[Math.floor(Math.random() * (colors.length - 1))],
    },
    {
      order: 7,
      startLat: -19.885592,
      startLng: -43.951191,
      endLat: -15.595412,
      endLng: -56.05918,
      arcAlt: 0.1,
      color: colors[Math.floor(Math.random() * (colors.length - 1))],
    },
    {
      order: 7,
      startLat: 48.8566,
      startLng: -2.3522,
      endLat: 52.52,
      endLng: 13.405,
      arcAlt: 0.1,
      color: colors[Math.floor(Math.random() * (colors.length - 1))],
    },
    {
      order: 7,
      startLat: 52.52,
      startLng: 13.405,
      endLat: 34.0522,
      endLng: -118.2437,
      arcAlt: 0.2,
      color: colors[Math.floor(Math.random() * (colors.length - 1))],
    },
    {
      order: 8,
      startLat: -8.833221,
      startLng: 13.264837,
      endLat: -33.936138,
      endLng: 18.436529,
      arcAlt: 0.2,
      color: colors[Math.floor(Math.random() * (colors.length - 1))],
    },
    {
      order: 8,
      startLat: 49.2827,
      startLng: -123.1207,
      endLat: 52.3676,
      endLng: 4.9041,
      arcAlt: 0.2,
      color: colors[Math.floor(Math.random() * (colors.length - 1))],
    },
    {
      order: 8,
      startLat: 1.3521,
      startLng: 103.8198,
      endLat: 40.7128,
      endLng: -74.006,
      arcAlt: 0.5,
      color: colors[Math.floor(Math.random() * (colors.length - 1))],
    },
    {
      order: 9,
      startLat: 51.5072,
      startLng: -0.1276,
      endLat: 34.0522,
      endLng: -118.2437,
      arcAlt: 0.2,
      color: colors[Math.floor(Math.random() * (colors.length - 1))],
    },
    {
      order: 9,
      startLat: 22.3193,
      startLng: 114.1694,
      endLat: -22.9068,
      endLng: -43.1729,
      arcAlt: 0.7,
      color: colors[Math.floor(Math.random() * (colors.length - 1))],
    },
    {
      order: 9,
      startLat: 1.3521,
      startLng: 103.8198,
      endLat: -34.6037,
      endLng: -58.3816,
      arcAlt: 0.5,
      color: colors[Math.floor(Math.random() * (colors.length - 1))],
    },
    {
      order: 10,
      startLat: -22.9068,
      startLng: -43.1729,
      endLat: 28.6139,
      endLng: 77.209,
      arcAlt: 0.7,
      color: colors[Math.floor(Math.random() * (colors.length - 1))],
    },
    {
      order: 10,
      startLat: 34.0522,
      startLng: -118.2437,
      endLat: 31.2304,
      endLng: 121.4737,
      arcAlt: 0.3,
      color: colors[Math.floor(Math.random() * (colors.length - 1))],
    },
    {
      order: 10,
      startLat: -6.2088,
      startLng: 106.8456,
      endLat: 52.3676,
      endLng: 4.9041,
      arcAlt: 0.3,
      color: colors[Math.floor(Math.random() * (colors.length - 1))],
    },
    {
      order: 11,
      startLat: 41.9028,
      startLng: 12.4964,
      endLat: 34.0522,
      endLng: -118.2437,
      arcAlt: 0.2,
      color: colors[Math.floor(Math.random() * (colors.length - 1))],
    },
    {
      order: 11,
      startLat: -6.2088,
      startLng: 106.8456,
      endLat: 31.2304,
      endLng: 121.4737,
      arcAlt: 0.2,
      color: colors[Math.floor(Math.random() * (colors.length - 1))],
    },
    {
      order: 11,
      startLat: 22.3193,
      startLng: 114.1694,
      endLat: 1.3521,
      endLng: 103.8198,
      arcAlt: 0.2,
      color: colors[Math.floor(Math.random() * (colors.length - 1))],
    },
    {
      order: 12,
      startLat: 34.0522,
      startLng: -118.2437,
      endLat: 37.7749,
      endLng: -122.4194,
      arcAlt: 0.1,
      color: colors[Math.floor(Math.random() * (colors.length - 1))],
    },
    {
      order: 12,
      startLat: 35.6762,
      startLng: 139.6503,
      endLat: 22.3193,
      endLng: 114.1694,
      arcAlt: 0.2,
      color: colors[Math.floor(Math.random() * (colors.length - 1))],
    },
    {
      order: 12,
      startLat: 22.3193,
      startLng: 114.1694,
      endLat: 34.0522,
      endLng: -118.2437,
      arcAlt: 0.3,
      color: colors[Math.floor(Math.random() * (colors.length - 1))],
    },
    {
      order: 13,
      startLat: 52.52,
      startLng: 13.405,
      endLat: 22.3193,
      endLng: 114.1694,
      arcAlt: 0.3,
      color: colors[Math.floor(Math.random() * (colors.length - 1))],
    },
    {
      order: 13,
      startLat: 11.986597,
      startLng: 8.571831,
      endLat: 35.6762,
      endLng: 139.6503,
      arcAlt: 0.3,
      color: colors[Math.floor(Math.random() * (colors.length - 1))],
    },
    {
      order: 13,
      startLat: -22.9068,
      startLng: -43.1729,
      endLat: -34.6037,
      endLng: -58.3816,
      arcAlt: 0.1,
      color: colors[Math.floor(Math.random() * (colors.length - 1))],
    },
    {
      order: 14,
      startLat: -33.936138,
      startLng: 18.436529,
      endLat: 21.395643,
      endLng: 39.883798,
      arcAlt: 0.3,
      color: colors[Math.floor(Math.random() * (colors.length - 1))],
    },
  ];
 
  return (
    <div className="flex flex-row items-center justify-center py-20 h-screen md:h-auto dark:bg-black bg-white relative w-full">
      <div className="max-w-7xl mx-auto w-full relative overflow-hidden h-full md:h-[40rem] px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <h2 className="text-center text-xl md:text-4xl font-bold text-black dark:text-white">
           {/* What I've done so far */}
          </h2>
          <p className="text-center text-base md:text-lg font-normal text-neutral-700 dark:text-neutral-200 max-w-md mt-2 mx-auto">
            {/* MY EXPERIENCE, IN A TIMELINE */}
          </p>
        </motion.div>
        <div className="absolute w-full bottom-0 inset-x-0 h-40 bg-gradient-to-b pointer-events-none select-none from-transparent dark:to-black to-white z-40" />
        <div className="absolute w-full -bottom-20 h-72 md:h-full z-10">
          <World data={sampleArcs} globeConfig={globeConfig} />
        </div>
      </div>
    </div>
  );
}

export function TimelineDemo() {
}

export default function Home() {
  const words = [
    { text: "Welcome" },
    { text: "to" },
    { text: "my" },
    { text: "portfolio," },
    { text: "I'm", className: "text-blue-500 dark:text-blue-500" },
    { text: "Abdurrahiym.", className: "text-blue-500 dark:text-blue-500" },
  ];

  const navItems = [
    {
      name: "Home",
      link: "/",
      icon: <IconHome className="h-4 w-4 text-neutral-500 dark:text-white" />,
    },
    {
      name: "About",
      link: "/about",
      icon: <IconUser className="h-4 w-4 text-neutral-500 dark:text-white" />,
    },
    {
      name: "Contact",
      link: "/contact",
      icon: <IconMessage className="h-4 w-4 text-neutral-500 dark:text-white" />,
    },
  ];

  const data = [
    {
      title: "2025 - Present",
      content: (
        <div>
          <p className="text-xl text-muted-foreground mt-4">
          Continuous Improvement Intern | Robert Bosch.</p>
          <br></br>
          <p className="text-1.1xl text-muted-foreground mt-4">
          <ul style={{ listStyleType: 'disc', paddingLeft: '20px' }}>
          <li >Utilised Python for scripting and automation to streamline supply chain processes and improve efficiency.</li>
          <li>Created internal programs using Java and JavaScript to streamline reporting processes.</li>
          <li>Provided data analysis and reporting to business associates using SAP and Power BI programs.</li>
          <li>Automated daily tasks and identified improvement projects to enhance workflow efficiency.</li>
          <li>Collaborated with various internal and external stakeholders including logistics, sales, and customer service teams to create streamlined software.</li>
          <li>Developed process documentation and recommended operational enhancements through analytical insights.</li>
          <br></br>
          </ul>            
          </p>                 
          <div className="grid grid-cols-2 gap-4">
            {/* <Image
              src="/rmit.jpg"
              alt="startup template"
              width={500}
              height={500}
              className="rounded-lg object-cover h-16 md:h-44 lg:h-60 w-full shadow-[0_0_24px_rgba(34,_42,_53,_0.06),_0_1px_1px_rgba(0,_0,_0,_0.05),_0_0_0_1px_rgba(34,_42,_53,_0.04),_0_0_4px_rgba(34,_42,_53,_0.08),_0_16px_68px_rgba(47,_48,_55,_0.05),_0_1px_0_rgba(255,_255,_255,_0.1)_inset]"
            /> */}
          </div>
        </div>
      ),
    },
    {
      title: "2024 - Present",
      content: (
        <div>
          <p className="text-xl text-muted-foreground mt-4">
          Full Stack Developer           </p>
          <br></br>
          <p className="text-1.1xl text-muted-foreground mt-4">
          <ul style={{ listStyleType: 'disc', paddingLeft: '20px' }}>
          <li >Designed and developed full-stack web applications, managing both front-end and backend development.      </li>
          <li>Built the front-end using JavaScript, React, HTML, and CSS, creating a responsive and user-friendly interface optimised for desktop and mobile users.      </li>
          <li>Developed the back end with Node.js, Express, and MySQL, implementing secure authentication, patient data management, and real-time appointment scheduling.</li>
          <li>Leveraged database services, ensuring a scalable and high-availability infrastructure.</li>
          <li>Integrated RESTful APIs for communication between front-end and back-end components, enhancing system performance and reliability.</li>
          <br></br>
          </ul>            
          </p>
        </div>
      ),
    },
    {
      title: "2021 - Present",
      content: (
        <div>
          <p className="text-xl text-muted-foreground mt-4">
          Bachelor of Software Engineering at RMIT University           </p>

<br></br>
<p className="text-1.1xl text-muted-foreground mt-4">
<ul style={{ listStyleType: 'disc', paddingLeft: '20px' }}>
<li >Gained a strong foundation in programming, software design, and systems architecture.</li>
<li>Developed hands-on experience with web development, cloud computing, automation, and machine learning.</li>
<li>Learned to manage the full software development lifecycle — from planning and implementation to testing and deployment.</li>
<li>Applied Agile and Scrum methodologies in collaborative, real-world project environments.</li>
<li>Strengthened problem-solving skills and the ability to adapt to new tools and technologies quickly.</li>
<li>Built scalable, efficient, and user-focused software solutions through both individual and team-based projects.</li>
<li>Gained experience in critical thinking and technical decision-making in complex software systems.</li>
</ul>
</p>    
          <div className="grid grid-cols-2 gap-4">
          </div>
        </div>
      ),
    },
  ];

  return (
    <div className="dark bg-background min-h-screen">
      <FloatingNav navItems={navItems} />
      <BackgroundLines>
        <div className="relative z-10 flex flex-col items-center justify-center min-h-screen py-20 gap-8">
          <p className="text-muted-foreground text-base mb-4">
            I'm a Software Developer who's aspiration is to be proficient in all realms of technology
          </p>
          <TypewriterEffect words={words} />
        </div>
      </BackgroundLines>

      {/* About Section (Moved BEFORE Globe Section) */}
      <section className="w-full py-20 flex items-center justify-center bg-white dark:bg-black">
        <div className="max-w-4xl px-4 text-center">
          <h2 className="text-3xl font-bold text-foreground">About Me</h2>
          <p className="text-xl text-muted-foreground mt-4">
            Hello! My name is Abdurrahiym Bugday, and I'm a passionate,
            detail-oriented software developer with extensive proficiency in
            Python, Java, JavaScript, C++, and a diverse range of other
            programming languages and tools. My expertise spans various areas of
            software development, including backend devlopment and 
            automation enabling me to deliver
            comprehensive and streamlined solutions.
          </p>
          <p className="text-xl text-muted-foreground mt-4">
            With an in-depth knowledge of cloud computing and database services,
            particularly with Amazon Web Services (AWS), where I've designed and
            implemented scalable, secure, and highly available applications.
          </p>
          <p className="text-xl text-muted-foreground mt-4">
            Driven by curiosity and a commitment to continuous learning, my
            enthusiasm for technology motivates me to continually deepen my
            software knowledge and improve the quality of my final products.
          </p>
          <p className="text-xl text-muted-foreground mt-4">
            Collaboration and clear communication are integral to my approach. I
            actively engage with stakeholders business teams to
            thoroughly understand their unique requirements as my ultimate goal is
            to create tailored software solutions that effectively address
            real-world challenges, consistently surpassing expectations to deliver
            exceptional outcomes. Ultimately, quality, maintainability, and
            performance are at the heart of everything I do.
          </p>
          <p className="text-xl text-muted-foreground mt-4">
          I am dedicated to
            producing clean, efficient, and robust code that contributes positively
            and sustainably to the success of both my clients and the organisations
            I support.
          </p>
        </div>
      </section>

      {/* Globe Section (Moved AFTER About Section) */}
      <section className="w-full bg-white dark:bg-black">
        <GlobeDemo />
      </section>
      <div className="w-full bg-white dark:bg-black font-sans md:px-10">
      <Timeline data={data} />
      <div className="w-full py-4">
      <section className="w-full py-20 flex items-center justify-center bg-white dark:bg-black">
        <div className="max-w-4xl px-4 text-center">s
          <h2 className="text-3xl font-bold text-foreground">Personal Projects</h2>
          <p className="text-xl text-muted-foreground mt-4">
          These featured projects underscore my expertise through real-world solutions, highlighting my ability to tackle complex challenges, utilise diverse technologies, and manage projects effectively from conception to deployment. They showcase my commitment to building functional, user-focused applications that address specific needs and deliver tangible results.
         </p>
        </div>
      </section>
      <section className="w-full py-5 flex items-center justify-center bg-white dark:bg-black">
      <div className="flex flex-wrap justify-center gap-16">
  <CardContainer>
    <CardBody className="bg-white dark:bg-gray-950 border dark:border-white/[0.1] w-[340px] h-[400px] rounded-2xl p-4 shadow-lg">
      <CardItem translateZ="50" className="w-full">
        <Image
          src="/web1.jpg"
          alt="Web Project"
          width={500}
          height={300}
          className="rounded-lg object-cover w-full h-48"
        />
      </CardItem>
      <CardItem translateZ="30" className="mt-4">
        <h3 className="text-lg font-bold text-neutral-900 dark:text-white">Medical Clinic Website</h3>
        <p className="text-sm text-muted-foreground mt-2">
        Developed a comprehensive website for a medical clinic, integrating a React-based front-end with a robust Node.js/Express backend. The platform features secure authentication and efficient RESTful API integration ensuring a user-friendly solution.

</p>
      </CardItem>
    </CardBody>
  </CardContainer>
  <div className="flex flex-wrap justify-center gap-16">
  <CardContainer>
    <CardBody className="bg-white dark:bg-gray-950 border dark:border-white/[0.1] w-[340px] h-[400px] rounded-2xl p-4 shadow-lg">
      <CardItem translateZ="50" className="w-full">
        <Image
          src="/web2.jpg"
          alt="Web Project"
          width={500}
          height={300}
          className="rounded-lg object-cover w-full h-48"
        />
      </CardItem>
      <CardItem translateZ="30" className="mt-4">
        <h3 className="text-lg font-bold text-neutral-900 dark:text-white">Engineering Company Website</h3>
        <p className="text-sm text-muted-foreground mt-2">
        Developed a dynamic website for an engineering company using React for a modern, responsive front end and Node.js/Express for efficient server-side functionality. The platform delivers a professional user experience that effectively highlights their expertise.

</p>
      </CardItem>
    </CardBody>
  </CardContainer>
</div>

</div>

    </section>
    </div>
    </div>
    </div>
  );
}