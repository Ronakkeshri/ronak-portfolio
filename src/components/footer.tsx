import { FaGithub, FaLinkedin } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

export function Footer() {
  return (
    <footer className="py-8 bg-[#030014] text-center relative z-10 border-t border-white/5">
      <div className="flex justify-center gap-6 mb-4">
        <a
          href=" https://github.com/Ronakkeshri"
          target="_blank"
          rel="noopener noreferrer"
          className="text-gray-400 hover:text-white transition-colors"
        >
          <FaGithub className="w-5 h-5" />
        </a>

        <a
          href="https://www.linkedin.com/in/ronak-kumar-keshri-486b9228b/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-gray-400 hover:text-white transition-colors"
        >
          <FaLinkedin className="w-5 h-5" />
        </a>

        <a
          href="https://x.com/mr_ronak9"
          target="_blank"
          rel="noopener noreferrer"
          className="text-gray-400 hover:text-white transition-colors"
        >
          <FaXTwitter className="w-5 h-5" />
        </a>
      </div>
      <p className="text-gray-500 text-sm font-mono hover:text-blue-500 transition-colors cursor-pointer inline-block">
        Designed & Developed by Ronak Kumar Keshri © 2026
      </p>
    </footer>
  );
}
