import React from "react";
import { Github, Linkedin, Twitter, MessageCircleIcon } from "lucide-react";

const Footer: React.FC = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="dark:bg-neutral-900 dark:text-gray-300 py-8 mt-12 border-t dark:border-gray-800 bg-white text-neutral-900 border-neutral-200 flex items-center justify-center">
      <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Left side - Name and Rights */}
        <div className="text-center md:text-left">
          <h3 className="text-lg font-semibold">© {year} Rayan portfolio</h3>
          <p className="text-sm text-gray-400">
            Designed & Built with using Next.js and Tailwind CSS
          </p>
        </div>

        {/* Right side - Social Links */}
        <div className="flex space-x-6 text-xl">
          <a
            href="https://github.com/tawsifulalamraiyan"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
          >
            <Github />
          </a>
          <a
            href="https://linkedin.com/in/tawsiful-alam-raiyan"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
          >
            <Linkedin />
          </a>
          <a
            href="https://twitter.com/tawsifulalamraiyan"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
          >
            <Twitter />
          </a>
          <a
            href="mailto:tawsifulraiyan@gmail.com"
            className="hover:text-white transition-colors"
          >
            <MessageCircleIcon />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
