"use client";

import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-pink-100 via-white to-blue-100 text-gray-900">
      
      <section className="flex flex-col items-center justify-center text-center py-16 px-6 animate-bounce">
        <img
          src="/profil.png"
          alt="Foto Profil"
          width="150"
          height="150"
          className="rounded-full shadow-lg mt-4 border-4 border-pink-300"
        />
        <h1 className="text-3xl font-bold mt-4 text-pink-700">vidhilla nuristina</h1>
        <p className="text-lg text-gray-700">JURUSAN RPL</p>
      </section>

      
      <section className="max-w-3xl mx-auto px-6 py-10 hover:animate-pulse">
        <div className="bg-white shadow-lg rounded-2xl p-6">
          <h2 className="text-2xl font-bold mb-4 text-center text-blue-600">Portofolio</h2>
          <p><strong>Nama:</strong> <span className="text-pink-600">Vidi</span></p>
          <p><strong>Jurusan:</strong> <span className="text-blue-600">RPL</span></p>
          <p><strong>Tanggal Lahir:</strong> <span className="text-green-600">2008</span></p>
          <p><strong>Hobby:</strong> <span className="text-purple-600">Menyanyi, Memasak</span></p>
          <p><strong>Alamat:</strong> <span className="text-orange-600">Perumahan Asrikaton Indah</span></p>
        </div>
      </section>

      
      <section className="max-w-3xl mx-auto px-6 py-10">
        <div className="bg-white shadow-lg rounded-2xl p-6">
          <h2 className="text-2xl font-bold mb-6 text-center text-green-600">Projects</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-gray-100 rounded-xl p-4 shadow hover:scale-105 transition">
              <Image
                src="/hm3.png"
                alt="Project 1"
                width={400}
                height={250}
                className="rounded-lg"
                unoptimized
              />
              <h3 className="font-semibold mt-3 text-pink-700">Project 1</h3>
              <p className="text-sm text-gray-600">kenangan saat cap 3 jri.</p>
            </div>
            <div className="bg-gray-100 rounded-xl p-4 shadow hover:scale-105 transition">
              <Image
                src="/hm4.png"
                alt="Project 2"
                width={400}
                height={300}
                className="rounded-lg"
                unoptimized
              />
              <h3 className="font-semibold mt-3 text-blue-700">Project 2</h3>
              <p className="text-sm text-gray-600">kenangan saat usai uprak.</p>
            </div>
          </div>
        </div>
      </section>

      
      <section className="max-w-3xl mx-auto px-6 py-10">
        <div className="bg-white shadow-lg rounded-2xl p-6 text-center">
          <h2 className="text-2xl font-bold mb-6 text-purple-600">Skills</h2>
          <div className="grid grid-cols-5 gap-6 justify-items-center">
            <div className="flex flex-col items-center hover:scale-110 transition">
              <div className="w-16 h-16 flex items-center justify-center rounded-full bg-orange-200 shadow">
                <img src="/file.svg" alt="HTML" width="40" height="40" />
              </div>
              <span className="text-sm font-medium mt-2 text-orange-600">HTML</span>
            </div>
            <div className="flex flex-col items-center hover:scale-110 transition">
              <div className="w-16 h-16 flex items-center justify-center rounded-full bg-blue-200 shadow">
                <img src="/globe.svg" alt="CSS" width="40" height="40" />
              </div>
              <span className="text-sm font-medium mt-2 text-blue-600">CSS</span>
            </div>
            <div className="flex flex-col items-center hover:scale-110 transition">
              <div className="w-16 h-16 flex items-center justify-center rounded-full bg-black text-white shadow">
                <img src="/next.svg" alt="Next.js" width="40" height="40" />
              </div>
              <span className="text-sm font-medium mt-2 text-black">Next.js</span>
            </div>
            <div className="flex flex-col items-center hover:scale-110 transition">
              <div className="w-16 h-16 flex items-center justify-center rounded-full bg-gray-300 shadow">
                <img src="/vercel.svg" alt="Vercel" width="40" height="40" />
              </div>
              <span className="text-sm font-medium mt-2 text-gray-700">Vercel</span>
            </div>
            <div className="flex flex-col items-center hover:scale-110 transition">
              <div className="w-16 h-16 flex items-center justify-center rounded-full bg-yellow-200 shadow font-bold text-lg">
                JS
              </div>
              <span className="text-sm font-medium mt-2 text-yellow-600">JavaScript</span>
            </div>
          </div>
        </div>
      </section>


      <section className="max-w-3xl mx-auto px-6 py-10">
        <div className="bg-white shadow-lg rounded-2xl p-6 text-center">
          <h2 className="text-2xl font-bold mb-6 text-pink-600">Contact Me</h2>
          <div className="flex justify-center gap-6">
            <a
              href="https://wa.me/085803721579"
              target="_blank"
              className="flex items-center gap-2 px-4 py-2 rounded-full bg-green-500 text-white shadow hover:bg-green-600 transition"
            >
              <img src="/WA.png" alt="WhatsApp" width="20" height="20" />
              <span>WhatsApp</span>
            </a>
            <a
              href="https://www.instagram.com/secc.vdyl4/profilecard/?igsh=N3J6bm9sbnFzNzNo"
              target="_blank"
              className="flex items-center gap-2 px-4 py-2 rounded-full bg-pink-500 text-white shadow hover:bg-pink-600 transition"
            >
              <img src="/IG.png" alt="Instagram" width="20" height="20" />
              <span>Instagram</span>
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
