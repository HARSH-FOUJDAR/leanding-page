import React from "react";

const Card = ({ title, description, icon }) => (
  <div className="flex relative bottom-15 gap-4 p-6 bg-[#0d0d0d] rounded-xl border border-gray-700 hover:shadow-lg transition">
    <div className="text-indigo-500 bg-[#111] p-3 border border-gray-700 rounded-lg">
      {icon}
    </div>

    <div className="flex-1">
      <h3 className="text-lg font-semibold text-white">{title}</h3>
      <p className="text-gray-300 mt-1 text-sm">{description}</p>
    </div>

    <div className="text-white self-start opacity-60">
      <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5"
        fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="m9 5 7 7-7 7" />
      </svg>
    </div>
  </div>
);

const Hero = () => {
  return (
    <div className="bg-[#0d0d0d] py-16">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

        {/* CARD 1 */}
        <Card
          title="Request time off"
          description="Doloribus dolores nostrum quia qui natus officia quod et dolorem."
          icon={
            <svg xmlns="http://www.w3.org/2000/svg"
              className="w-6 h-6"
              fill="none" viewBox="0 0 24 24"
              stroke="currentColor" strokeWidth="1.5">
              <path strokeLinecap="round" strokeLinejoin="round"
                d="M12 6v6h4.5m4.5 0A9 9 0 1 1 3 12a9 9 0 0 1 18 0Z" />
            </svg>
          }
        />

        {/* CARD 2 */}
        <Card
          title="Benefits"
          description="Doloribus dolores nostrum quia qui natus officia quod et dolorem."
          icon={
            <svg xmlns="http://www.w3.org/2000/svg"
              className="w-6 h-6"
              fill="none" viewBox="0 0 24 24"
              stroke="currentColor" strokeWidth="1.5">
              <path strokeLinecap="round" strokeLinejoin="round"
                d="m4.5 12 6 6L19.5 7" />
            </svg>
          }
        />

        {/* CARD 3 */}
        <Card
          title="Schedule a one-on-one"
          description="Doloribus dolores nostrum quia qui natus officia quod et dolorem."
          icon={
            <svg xmlns="http://www.w3.org/2000/svg"
              className="w-6 h-6"
              fill="none" viewBox="0 0 24 24"
              stroke="currentColor" strokeWidth="1.5">
              <path strokeLinecap="round" strokeLinejoin="round"
                d="M12 6.75a5.25 5.25 0 1 0 0 10.5 5.25 5.25 0 0 0 0-10.5Z" />
            </svg>
          }
        />

        {/* CARD 4 */}
        <Card
          title="Payroll"
          description="Doloribus dolores nostrum quia qui natus officia quod et dolorem."
          icon={
            <svg xmlns="http://www.w3.org/2000/svg"
              className="w-6 h-6"
              fill="none" viewBox="0 0 24 24"
              stroke="currentColor" strokeWidth="1.5">
              <path strokeLinecap="round" strokeLinejoin="round"
                d="M12 3v18m9-9H3" />
            </svg>
          }
        />

        {/* CARD 5 */}
        <Card
          title="Submit an expense"
          description="Doloribus dolores nostrum quia qui natus officia quod et dolorem."
          icon={
            <svg xmlns="http://www.w3.org/2000/svg"
              className="w-6 h-6"
              fill="none" viewBox="0 0 24 24"
              stroke="currentColor" strokeWidth="1.5">
              <path strokeLinecap="round" strokeLinejoin="round"
                d="M9 12h6m-3-3v6m9-6a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
            </svg>
          }
        />

        {/* CARD 6 */}
        <Card
          title="Training"
          description="Doloribus dolores nostrum quia qui natus officia quod et dolorem."
          icon={
            <svg xmlns="http://www.w3.org/2000/svg"
              className="w-6 h-6"
              fill="none" viewBox="0 0 24 24"
              stroke="currentColor" strokeWidth="1.5">
              <path strokeLinecap="round" strokeLinejoin="round"
                d="M12 6.75c-4.97 0-9 2.239-9 5v2.25h18V11.75c0-2.761-4.03-5-9-5Z" />
            </svg>
          }
        />

      </div>
    </div>
  );
};

export default Hero;
