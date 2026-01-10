import HeroImg from "@/assets/images/krish.jpg";
import OlovaLogo from "@/assets/images/olova.png";

export default function About() {
  return (
    <section id="about" className="py-16 md:py-32 text-white bg-[#04081A]">
      <div className="mx-auto max-w-5xl space-y-8 px-6 md:space-y-16">
        <h2 className="relative z-10 max-w-xl text-4xl font-medium lg:text-5xl text-white">
          Full-Stack Developer, Problem Solver, Scalable Systems Builder
        </h2>

        <div className="grid gap-6 sm:grid-cols-2 md:gap-12 lg:gap-24">
          {/* Image */}
          <div className="relative mb-6 sm:mb-0">
            <div className="bg-linear-to-b aspect-76/59 relative rounded-2xl p-px from-zinc-300 to-transparent">
              <img
                src={HeroImg}
                alt="Krish Singh portrait"
                className="block rounded-[15px] shadow"
                width={1207}
                height={929}
                loading="lazy"
              />
            </div>
          </div>

          {/* Content */}
          <div className="relative space-y-4">
            <p className="text-white">
              Hello! I’m <span className="font-semibold">Krish Singh</span>, a{" "}
              <span className="font-semibold">
                backend-focused Software Developer
              </span>{" "}
              who enjoys building scalable, reliable, and performance-driven
              applications. I primarily work with{" "}
              <span className="font-semibold">
                Node.js, Express.js, MongoDB, and React.js
              </span>{" "}
              to design clean APIs, robust services, and maintainable system
              architectures.
            </p>

            <p className="text-white">
              I’ve engineered production-grade backend systems like the{" "}
              <span className="font-semibold">
                ExecHub microservices platform
              </span>
              , implementing{" "}
              <span className="font-semibold">
                RESTful APIs, authentication and authorization, inter-service
                communication, and asynchronous job processing
              </span>{" "}
              at scale, along with other service-based and full-stack
              applications.
            </p>

            <div className="pt-6">
              <blockquote className="border-l-4 border-gray-300 pl-4">
                <p className="text-white">
                  I’m a continuous learner, actively diving deeper into{" "}
                  <span className="font-semibold">
                    Cloud, DevOps, and Distributed Systems
                  </span>{" "}
                  — exploring Docker, AWS, CI/CD pipelines, message queues, and
                  system scalability. I enjoy optimizing performance, designing
                  fault-tolerant systems, and building backend architectures
                  that work reliably in real-world production environments.
                </p>

                <div className="mt-6 space-y-3">
                  <cite className="block font-medium text-white">
                    Krish Singh, Full-Stack Software Developer
                  </cite>

                  <div className="flex items-center gap-2">
                    <img
                      src={OlovaLogo}
                      alt="Olova logo"
                      className="h-5"
                      loading="lazy"
                    />
                    <span className="text-white">
                      Problem Solving • Scalable Systems • Cloud-Native Apps
                    </span>
                  </div>
                </div>
              </blockquote>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
