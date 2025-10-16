"use client";
import { Typewriter } from "react-simple-typewriter";
import { Button } from "./ui/button";
import Image from "next/image";
import Link from "next/link";
import { Github, Linkedin, Twitter, ArrowRight, Sparkles } from "lucide-react";

const Hero = () => {
  const github = "https://github.com/tawsifulalamraiyan";
  const linkedin = "https://linkedin.com/tawsiful-alam-raiyan";
  const twitter = "https://twitter.com/tawsifulalamraiyan";

  return (
    <main className="min-h-screen flex items-center justify-between px-6 md:px-10 lg:px-20 bg-gradient-to-br from-neutral-950 via-neutral-900 to-neutral-950 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-20 left-20 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl animate-pulse delay-700"></div>
      </div>

      <section className="flex flex-col gap-8 w-full max-w-2xl z-10">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-neutral-800/50 border border-neutral-700 w-fit backdrop-blur-sm">
          <Sparkles className="w-4 h-4 text-yellow-400" />
          <span className="text-sm text-neutral-300">Available for work</span>
        </div>

        {/* Main heading */}
        <div>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-4 leading-tight">
            <Typewriter
              words={["Hello world!", "Welcome to my site!", "I'm Raiyan"]}
              loop={true}
              typeSpeed={70}
              deleteSpeed={50}
              delaySpeed={1500}
            />
          </h1>
          <p className="text-xl text-neutral-400 max-w-xl">
            Full-stack developer crafting beautiful digital experiences with
            modern web technologies
          </p>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-wrap items-center gap-4">
          <Button className="group px-8 py-6 text-lg bg-white text-black hover:bg-neutral-200 transition-all duration-300">
            Get started
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
          <Button
            variant="outline"
            className="px-8 py-6 text-lg border-neutral-700 text-white hover:bg-neutral-800 transition-all duration-300"
          >
            View work
          </Button>
        </div>

        {/* Social links */}
        <ul className="flex items-center gap-4 mt-2">
          <li className="group">
            <Link
              href={github}
              className="flex items-center justify-center w-12 h-12 rounded-full bg-neutral-800/50 border border-neutral-700 text-neutral-400 hover:text-white hover:border-neutral-500 hover:bg-neutral-800 transition-all duration-300 backdrop-blur-sm"
            >
              <Github className="w-5 h-5" />
            </Link>
          </li>
          <li className="group">
            <Link
              href={linkedin}
              className="flex items-center justify-center w-12 h-12 rounded-full bg-neutral-800/50 border border-neutral-700 text-neutral-400 hover:text-white hover:border-neutral-500 hover:bg-neutral-800 transition-all duration-300 backdrop-blur-sm"
            >
              <Linkedin className="w-5 h-5" />
            </Link>
          </li>
          <li className="group">
            <Link
              href={twitter}
              className="flex items-center justify-center w-12 h-12 rounded-full bg-neutral-800/50 border border-neutral-700 text-neutral-400 hover:text-white hover:border-neutral-500 hover:bg-neutral-800 transition-all duration-300 backdrop-blur-sm"
            >
              <Twitter className="w-5 h-5" />
            </Link>
          </li>
        </ul>
      </section>

      {/* Profile image section */}
      <section className="hidden lg:block z-10">
        <div className="relative group">
          {/* Glow effect */}
          <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-blue-600 rounded-3xl blur-2xl opacity-30 group-hover:opacity-50 transition-opacity duration-500"></div>

          {/* Image container */}
          <div className="relative h-80 w-80 rounded-3xl border-2 border-neutral-700 shadow-2xl shadow-neutral-900 overflow-hidden bg-neutral-800 group-hover:border-neutral-600 transition-all duration-500 group-hover:scale-105">
            <Image
              src="/me.png"
              alt="Raiyan"
              width={320}
              height={320}
              className="object-cover w-full h-full"
            />
          </div>
        </div>
      </section>
    </main>
  );
};

export default Hero;
