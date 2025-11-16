const Footer = () => {
  return (
    <footer className="bg-[#0d0d0d] text-gray-300 py-16 px-6 md:px-20">

      {/* Top Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">

        {/* Left Get Started */}
        <div>
          <h2 className="text-3xl font-semibold text-white">Get started</h2>
          <p className="text-gray-400 mt-2">
            Boost your productivity. Start using our app today.
          </p>

          <p className="text-gray-400 mt-4">
            Incididunt sint fugiat pariatur cupidatat consectetur sit cillum
            anim id veniam aliqua proident excepteur commodo do ea.
          </p>

          <a
            href="#"
            className="inline-block mt-6 bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2 rounded-lg"
          >
            Get started
          </a>
        </div>

        {/* Middle Links */}
        <div className="flex gap-16">

          <div>
            <h3 className="text-white font-semibold mb-3">Solutions</h3>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-white">Marketing</a></li>
              <li><a href="#" className="hover:text-white">Analytics</a></li>
              <li><a href="#" className="hover:text-white">Automation</a></li>
              <li><a href="#" className="hover:text-white">Commerce</a></li>
              <li><a href="#" className="hover:text-white">Insights</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-3">Support</h3>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-white">Submit ticket</a></li>
              <li><a href="#" className="hover:text-white">Documentation</a></li>
              <li><a href="#" className="hover:text-white">Guides</a></li>
            </ul>
          </div>

        </div>

        {/* Right Links */}
        <div className="flex gap-16">

          <div>
            <h3 className="text-white font-semibold mb-3">Company</h3>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-white">About</a></li>
              <li><a href="#" className="hover:text-white">Blog</a></li>
              <li><a href="#" className="hover:text-white">Jobs</a></li>
              <li><a href="#" className="hover:text-white">Press</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-3">Legal</h3>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-white">Terms of service</a></li>
              <li><a href="#" className="hover:text-white">Privacy policy</a></li>
              <li><a href="#" className="hover:text-white">License</a></li>
            </ul>
          </div>

        </div>

      </div>

      {/* Social + Bottom */}
      <div className="border-t border-gray-700 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-6">

        {/* Social icons */}
        <div className="flex gap-6 text-gray-300">
          <a href="#" className="hover:text-white">Facebook</a>
          <a href="#" className="hover:text-white">Instagram</a>
          <a href="#" className="hover:text-white">X</a>
          <a href="#" className="hover:text-white">GitHub</a>
          <a href="#" className="hover:text-white">YouTube</a>
        </div>

        <p className="text-gray-400">© 2024 Your Company, Inc. All rights reserved.</p>
      </div>

    </footer>
  );
};

export default Footer;
