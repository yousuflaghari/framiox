const Footer = () => {
  return (
    <footer className="bg-[#111111] text-gray-400 px-6 lg:px-16 py-12 font-sans border-t border-zinc-800">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Logo + Description */}
        <div className="space-y-4">
          <div className="flex items-center space-x-2 text-white font-bold text-xl">
            <span className="border border-white p-0.5 rounded text-sm">
              🔲
            </span>
            <span>twibbonize</span>
          </div>

          <p className="text-sm leading-relaxed text-gray-400">
            The ultimate platform to launch visual campaigns, empower your
            community, and make your voice loud and clear.
          </p>
        </div>

        {/* Explore */}
        <div>
          <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">
            Explore
          </h4>

          <ul className="space-y-2 text-sm">
            <li>
              <a href="#" className="hover:text-white transition">
                Trending Campaigns
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition">
                Popular Frames
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition">
                Categories
              </a>
            </li>
          </ul>
        </div>

        {/* For Creators */}
        <div>
          <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">
            For Creators
          </h4>

          <ul className="space-y-2 text-sm">
            <li>
              <a href="#" className="hover:text-white transition">
                How it Works
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition">
                Pricing plans
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition">
                Success Stories
              </a>
            </li>
          </ul>
        </div>

        {/* Legal */}
        <div>
          <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">
            Legal
          </h4>

          <ul className="space-y-2 text-sm">
            <li>
              <a href="#" className="hover:text-white transition">
                Privacy Policy
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition">
                Terms of Service
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition">
                Support Center
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="max-w-7xl mx-auto mt-12 pt-6 border-t border-zinc-800 flex flex-col sm:flex-row items-center justify-between text-xs">
        <p>&copy; 2026 Twibbonize Clone. All rights reserved.</p>

        <div className="flex space-x-4 mt-4 sm:mt-0">
          <a href="#" className="hover:text-white transition">
            Facebook
          </a>
          <a href="#" className="hover:text-white transition">
            Twitter
          </a>
          <a href="#" className="hover:text-white transition">
            Instagram
          </a>
        </div>
      </div>
    </footer>
  );
};
export default Footer;
