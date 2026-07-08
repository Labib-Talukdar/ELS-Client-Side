// import React from 'react';
// import { Outlet } from 'react-router-dom';

// const Home = () => {
//     return (
//         <div>
            
//             <Outlet></Outlet>
//         </div>
//     );
// };

// export default Home;






import { Link } from "react-router-dom";

const departments = [
  { code: "CIV", name: "Civil Technology" },
  { code: "ELE", name: "Electrical Technology" },
  { code: "CSE", name: "Computer Science and Technology" },
  { code: "MEC", name: "Mechanical Technology" },
];

const notices = [
  { date: "10 Jul 2026", title: "Mid-term exam routine published" },
  { date: "05 Jul 2026", title: "Admission notice for 2026 session" },
  { date: "28 Jun 2026", title: "Result: 3rd semester published" },
];

const features = [
  { title: "Class materials", desc: "Notes, slides and lab sheets in one place" },
  { title: "Assignments", desc: "Submit work online and track deadlines" },
  { title: "Attendance and results", desc: "See your progress by semester" },
  { title: "Notice board", desc: "Exam routines and updates as they are posted" },
];

export default function Home() {
  return (
    <div className="bg-white text-gray-800">
      {/* Hero */}
      <section className="mx-auto max-w-5xl px-6 py-16 sm:px-10 sm:py-20">
        <p className="mb-3 text-xs font-medium uppercase tracking-widest text-gray-400">
          Learning management system
        </p>
        <h1 className="mb-4 max-w-2xl text-3xl font-bold leading-tight text-gray-900 sm:text-4xl">
          Moulovibazar Polytechnic Institute
        </h1>
        <p className="mb-8 max-w-xl text-gray-500">
          Course materials, assignments and results for every department, in one place.
        </p>
        <div className="flex gap-3">
          <Link
            to="/login"
            className="rounded-lg bg-black px-6 py-2.5 font-medium text-white"
          >
            Get started
          </Link>
          <Link
            to="/courses"
            className="rounded-lg border border-gray-300 px-6 py-2.5 font-medium text-gray-700"
          >
            Browse courses
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-3 gap-4 border-t border-gray-100 pt-8 sm:max-w-md">
          <div>
            <p className="text-2xl font-bold text-gray-900">{departments.length}</p>
            <p className="text-xs text-gray-400">Departments</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-gray-900">2026</p>
            <p className="text-xs text-gray-400">Current session</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-gray-900">MPI</p>
            <p className="text-xs text-gray-400">Institute code</p>
          </div>
        </div>
      </section>

      {/* Notice board */}
      <section className="mx-auto max-w-5xl px-6 py-12 sm:px-10">
        <div className="mb-5 flex items-baseline justify-between">
          <h2 className="text-xl font-bold text-gray-900">Notice board</h2>
          <Link to="/notices" className="text-sm text-gray-500 hover:text-gray-900">
            View all
          </Link>
        </div>
        <ul className="border-t border-gray-100">
          {notices.map((n) => (
            <li
              key={n.title}
              className="flex gap-5 border-b border-gray-100 py-3.5"
            >
              <span className="min-w-[90px] text-xs text-gray-400">{n.date}</span>
              <span className="text-sm text-gray-800">{n.title}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Departments */}
      <section className="mx-auto max-w-5xl px-6 py-12 sm:px-10">
        <div className="mb-5 flex items-baseline justify-between">
          <h2 className="text-xl font-bold text-gray-900">Departments</h2>
        </div>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-4">
          {departments.map((d) => (
            <Link
              key={d.code}
              to={`/departments/${d.code.toLowerCase()}`}
              className="flex flex-col gap-1 rounded-lg border border-gray-200 p-4 hover:border-gray-400"
            >
              <span className="text-xs font-medium tracking-wide text-gray-400">
                {d.code}
              </span>
              <span className="font-medium text-gray-900">{d.name}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="mx-auto max-w-5xl px-6 py-12 sm:px-10">
        <div className="mb-5 flex items-baseline justify-between">
          <h2 className="text-xl font-bold text-gray-900">What you can do here</h2>
        </div>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-5">
          {features.map((f) => (
            <div key={f.title}>
              <h3 className="mb-1.5 font-medium text-gray-900">{f.title}</h3>
              <p className="text-sm leading-relaxed text-gray-500">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}