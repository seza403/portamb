"use client";

import Image from "next/image";
import { TypewriterEffect } from "@/components/ui/typewriter-effect";
import { BackgroundLines } from "@/components/ui/background-lines";
import dynamic from "next/dynamic";
import { Timeline } from "@/components/ui/timeline";
import { CardBody, CardContainer, CardItem } from "@/components/ui/3d-card";

const GlobeDemo = dynamic(() =>
  import("@/components/ui/GlobeDemo").then((mod) => mod.GlobeDemo), {
    ssr: false,
  }
);


const World = dynamic(() => import("@/components/ui/globe").then((m) => m.World), {
  ssr: false,
});
 
export default function Home() {
  const words = [
    { text: "Welcome" },
    { text: "to" },
    { text: "my" },
    { text: "portfolio," },
    { text: "Im", className: "text-blue-500 dark:text-blue-500" },
    { text: "Abdurrahiym.", className: "text-blue-500 dark:text-blue-500" },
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
      <BackgroundLines>
        <div className="relative z-10 flex flex-col items-center justify-center min-h-screen py-20 gap-8">
          <p className="text-muted-foreground text-base mb-4">
            I&apos;m a Software Developer who&apos;s aspiration is to be proficient in all realms of technology
          </p>
          <TypewriterEffect words={words} />
        </div>
      </BackgroundLines>

      {/* About Section (Moved BEFORE Globe Section) */}
      <section className="w-full py-20 flex items-center justify-center bg-white dark:bg-black">
        <div className="max-w-4xl px-4 text-center">
          <h2 className="text-3xl font-bold text-foreground">About Me</h2>
          <p className="text-xl text-muted-foreground mt-4">
            Hello! My name is Abdurrahiym Bugday, and I&apos;m a passionate,
            detail-oriented software developer with extensive proficiency in
            Python, Java, JavaScript, C++, and a diverse range of other
            programming languages and tools. My expertise spans various areas of
            software development, including backend devlopment and 
            automation enabling me to deliver
            comprehensive and streamlined solutions.
          </p>
          <p className="text-xl text-muted-foreground mt-4">
            With an in-depth knowledge of cloud computing and database services,
            particularly with Amazon Web Services (AWS), where I&apos;ve designed and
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