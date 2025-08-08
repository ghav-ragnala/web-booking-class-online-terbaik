import React, { useState, useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";
import {
  BookOpenIcon,
  CalendarCheckIcon,
  UsersIcon,
  InfoIcon,
  MenuIcon,
  Facebook,
  Instagram,
  Twitter,
  CheckCircle2Icon,
  StarIcon,
  LightbulbIcon,
  SearchIcon,
  CalendarIcon,
  UserPlusIcon,
  X,
} from "lucide-react";
import { Sheet, SheetTrigger, SheetContent } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ThemeToggle } from "../../components/ThemeToggle";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import Logo from "./../../assets/toga.png";

const Home = () => {
  const [aosReady, setAosReady] = useState(false);
  const [openModal, setOpenModal] = useState(false);
  const [selectedClass, setSelectedClass] = useState(null);

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      easing: "ease-out-cubic",
    });
    setAosReady(true);
  }, []);

  const handleOpenModal = (kelas) => {
    setSelectedClass(kelas);
    setOpenModal(true);
  };

  const features = [
    {
      icon: <LightbulbIcon className="w-8 h-8 text-white" />,
      title: "Belajar Efektif",
      desc: "Metode belajar interaktif yang meningkatkan pemahaman materi.",
    },
    {
      icon: <CalendarCheckIcon className="w-8 h-8 text-white" />,
      title: "Fleksibilitas Waktu",
      desc: "Akses kelas kapan saja dan di mana saja sesuai jadwal Anda.",
    },
    {
      icon: <UsersIcon className="w-8 h-8 text-white" />,
      title: "Komunitas Belajar",
      desc: "Bergabung dengan ribuan pelajar lainnya untuk berdiskusi dan berkolaborasi.",
    },
    {
      icon: <BookOpenIcon className="w-8 h-8 text-white" />,
      title: "Materi Terstruktur",
      desc: "Kurikulum lengkap yang dirancang oleh ahli di bidangnya.",
    },
  ];

  const howItWorksSteps = [
    {
      icon: <SearchIcon className="w-10 h-10 text-blue-600 dark:text-blue-400" />,
      title: "Cari Kelas",
      desc: "Temukan berbagai pilihan kelas menarik sesuai minat dan kebutuhan Anda.",
    },
    {
      icon: <CalendarIcon className="w-10 h-10 text-blue-600 dark:text-blue-400" />,
      title: "Pesan Jadwal",
      desc: "Pilih jadwal yang paling sesuai dengan ketersediaan waktu Anda.",
    },
    {
      icon: <UserPlusIcon className="w-10 h-10 text-blue-600 dark:text-blue-400" />,
      title: "Mulai Belajar",
      desc: "Bergabung dengan kelas online dan nikmati pengalaman belajar yang interaktif.",
    },
  ];

  const featuredClasses = [
    {
      title: "Mahir Matematika Dasar",
      desc: "Pelajari konsep dasar matematika dengan metode yang menyenangkan dan mudah dipahami.",
      price: "Gratis",
      image: "/images/class-math.jpg",
    },
    {
      title: "Coding untuk Pemula",
      desc: "Mulai belajar coding dari nol dengan bahasa pemrograman populer.",
      price: "Rp 99.000",
      image: "/images/coding.jpg",
    },
    {
      title: "Percakapan Bahasa Inggris Sehari-hari",
      desc: "Tingkatkan kemampuan berbicara bahasa Inggris Anda dengan latihan praktis.",
      price: "Rp 79.000",
      image: "/images/class-english.jpg",
    },
  ];

  const services = [
    "Ratusan pilihan kelas dari berbagai kategori",
    "Tutor berkualitas dan berpengalaman",
    "Akses materi belajar kapan saja dan di mana saja",
    "Komunitas belajar yang suportif",
  ];

  const testimonials = [
    {
      name: "Andi S.",
      rating: 5,
      comment: "Platform ini sangat membantu saya meningkatkan kemampuan matematika. Tutornya sabar dan penjelasannya mudah dimengerti.",
    },
    {
      name: "Rina P.",
      rating: 5,
      comment: "Saya sangat suka fleksibilitas jadwal yang ditawarkan. Bisa belajar kapan saja sesuai waktu luang saya.",
    },
  ];

  const faqs = [
    {
      q: "Apakah ada batasan waktu untuk mengakses materi?",
      a: "Sebagian besar kelas memberikan akses materi seumur hidup.",
    },
    {
      q: "Bagaimana jika saya memiliki pertanyaan saat belajar?",
      a: "Anda dapat bertanya langsung kepada tutor melalui forum diskusi atau sesi tanya jawab.",
    },
    {
      q: "Apakah saya bisa mendapatkan sertifikat setelah menyelesaikan kelas?",
      a: "Ya, sebagian besar kelas yang berhasil diselesaikan akan memberikan sertifikat elektronik.",
    },
  ];

  if (!aosReady)
    return (
      <div className="min-h-screen flex justify-center items-center">
        Loading...
      </div>
    );

  return (
    <div className="bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-gray-100 font-sans">
      <Helmet>
        <title>BCOT - Platform Booking Kelas Online Terbaik</title>
        <meta
          name="description"
          content="Temukan dan booking berbagai kelas online berkualitas dengan mudah dan fleksibel."
        />
        <link rel="canonical" href="https://yourdomain.com/" />
        <meta
          name="keywords"
          content="kelas online, belajar online, booking kelas, kursus online, tutor, pendidikan online"
        />
        <meta name="author" content="Tim BCOT" />
        <meta
          property="og:title"
          content="BCOT - Platform Booking Kelas Online Terbaik"
        />
        <meta
          property="og:description"
          content="Temukan dan booking berbagai kelas online berkualitas dengan mudah dan fleksibel."
        />
        <meta
          property="og:image"
          content="https://yourdomain.com/images/hero-banner.jpg"
        />
        <meta property="og:url" content="https://yourdomain.com/" />
      </Helmet>

      <div className="max-w-7xl mx-auto">
        <header className="sticky top-0 z-50 h-16 w-full bg-white/90 dark:bg-gray-950/90 backdrop-blur-md border-b border-gray-200 dark:border-gray-800 flex justify-between items-center px-4 sm:px-6 shadow-sm">
          <Link to="/" className="flex items-center gap-2">
            <img src={Logo} alt="BCOT Logo" className="h-10 w-10 object-contain" />
            <span className="text-xl font-bold text-blue-600 dark:text-blue-400">
              BCOT
            </span>
          </Link>

          <div className="flex items-center gap-2 md:hidden">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline" className="border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white dark:border-blue-400 dark:text-blue-400 dark:hover:bg-blue-400 dark:hover:text-gray-900">
                  <MenuIcon className="w-5 h-5" aria-hidden="true" />
                </Button>
              </SheetTrigger>
              <SheetContent
                side="right"
                className="w-[280px] px-6 pt-20 space-y-4 bg-white dark:bg-gray-950 text-blue-600 dark:text-blue-400"
              >
                <div className="flex flex-col space-y-4">
                  <a href="#keuntungan" className="hover:text-blue-800 dark:hover:text-blue-200">
                    Keuntungan
                  </a>
                  <a href="#cara-kerja" className="hover:text-blue-800 dark:hover:text-blue-200">
                    Cara Kerja
                  </a>
                  <a href="#kelas-unggulan" className="hover:text-blue-800 dark:hover:text-blue-200">
                    Kelas Unggulan
                  </a>
                  <a href="#testimoni" className="hover:text-blue-800 dark:hover:text-blue-200">
                    Testimoni
                  </a>
                  <a href="#faq" className="hover:text-blue-800 dark:hover:text-blue-200">
                    FAQ
                  </a>
                  <Link to="/login" className="hover:text-blue-800 dark:hover:text-blue-200">
                    Login
                  </Link>
                  <ThemeToggle />
                </div>
              </SheetContent>
            </Sheet>
          </div>

          <div className="hidden md:flex items-center gap-6 text-sm text-gray-600 dark:text-gray-300">
            <a href="#keuntungan" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
              Keuntungan
            </a>
            <a href="#cara-kerja" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
              Cara Kerja
            </a>
            <a href="#kelas-unggulan" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
              Kelas Unggulan
            </a>
            <a href="#testimoni" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
              Testimoni
            </a>
            <a href="#faq" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
              FAQ
            </a>
            <Link to="/login" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
              Login
            </Link>
            <ThemeToggle />
          </div>
        </header>

        <div className="px-4 sm:px-6 lg:px-8">
          <main className="space-y-24 py-2">
              <div className="grid md:grid-cols-2 items-center gap-12 p-8 md:p-16">
                <div className="space-y-6">
                  <h1 className="text-5xl font-extrabold leading-tight text-gray-900 dark:text-gray-100">
                    Platform Terbaik untuk Booking Kelas Online
                  </h1>
                  <p className="text-lg text-gray-600 dark:text-gray-300">
                    Temukan berbagai kelas online berkualitas dan jadwalkan sesuai
                    kebutuhan Anda. Belajar jadi lebih mudah dan fleksibel!
                  </p>
                  <ul className="space-y-2 text-gray-700 dark:text-gray-200">
                    {services.map((service, index) => (
                      <li key={index} className="flex items-center gap-2">
                        <CheckCircle2Icon className="w-5 h-5 text-green-500 dark:text-green-400" />
                        <span>{service}</span>
                      </li>
                    ))}
                  </ul>
                  <Link to="/register">
                    <Button className="mt-4 bg-blue-600 text-white font-semibold px-12 py-6 text-md text-center hover:bg-blue-700 dark:bg-blue-400 dark:text-gray-900 dark:hover:bg-blue-300 transition-colors rounded-full">
                      Mulai Sekarang 
                    </Button>
                  </Link>
                </div>
                <div className="flex justify-center md:justify-end">
                  <img
                    src="/images/booking.png"
                    alt="Ilustrasi booking kelas online"
                    className="w-[420px] md:w-[480px] rounded-lg shadow-md"
                    loading="lazy"
                  />
                </div>
              </div>

            <section id="keuntungan" data-aos="fade-up">
              <h2 className="text-3xl font-bold text-center mb-12 text-gray-900 dark:text-gray-100">
                Mengapa Belajar Online di BCOT?
              </h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                {features.map((feature, index) => (
                  <Card
                    key={index}
                    className="bg-white dark:bg-gray-900 p-6 rounded-xl border border-gray-200 dark:border-gray-800 shadow-sm hover:shadow-lg transition-shadow"
                  >
                    <CardContent className="flex flex-col items-center text-center p-0">
                      <div className="flex items-center justify-center w-14 h-14 rounded-full bg-blue-500 dark:bg-blue-600 mb-4">
                        {feature.icon}
                      </div>
                      <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                      <p className="text-gray-600 dark:text-gray-400 text-sm">
                        {feature.desc}
                      </p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>

            <section id="cara-kerja" data-aos="fade-up">
              <h2 className="text-3xl font-bold text-center mb-12 text-gray-900 dark:text-gray-100">
                Bagaimana Cara Kerjanya?
              </h2>
              <div className="grid md:grid-cols-3 gap-8">
                {howItWorksSteps.map((step, index) => (
                  <div key={index} className="text-center">
                    <div className="flex items-center justify-center w-20 h-20 rounded-full bg-blue-100 dark:bg-blue-900 mx-auto mb-4">
                      {step.icon}
                    </div>
                    <h4 className="text-xl font-semibold mb-2 text-gray-900 dark:text-gray-100">
                      {step.title}
                    </h4>
                    <p className="text-gray-600 dark:text-gray-400 text-sm">
                      {step.desc}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <section id="kelas-unggulan" data-aos="fade-up">
              <h2 className="text-3xl font-bold text-center mb-12 text-gray-900 dark:text-gray-100">
                Pilihan Kelas Unggulan
              </h2>
              <div className="grid md:grid-cols-3 gap-8">
                {featuredClasses.map((kelas, index) => (
                  <Card
                    key={index}
                    className="p-0 bg-white dark:bg-gray-900 rounded-xl shadow-md border border-gray-200 dark:border-gray-800"
                  >
                    <img
                      src={kelas.image}
                      alt={kelas.title}
                      className="rounded-t-xl w-full h-48 object-cover"
                      loading="lazy"
                    />
                    <CardContent className="p-6">
                      <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-gray-100">
                        {kelas.title}
                      </h3>
                      <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 line-clamp-2">
                        {kelas.desc}
                      </p>
                      <div className="flex items-center justify-between">
                        <span className="text-blue-600 dark:text-blue-400 font-semibold">
                          {kelas.price}
                        </span>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleOpenModal(kelas)}
                        >
                          Lihat Detail
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>

            <section id="testimoni" data-aos="fade-up">
              <h2 className="text-3xl font-bold text-center mb-12 text-gray-900 dark:text-gray-100">
                Apa Kata Pelanggan Kami?
              </h2>
              <div className="grid md:grid-cols-2 gap-8">
                {testimonials.map((t, i) => (
                  <Card
                    key={i}
                    className="bg-white dark:bg-gray-900 p-6 shadow-md border border-gray-200 dark:border-gray-800"
                  >
                    <CardContent className="p-0">
                      <div className="flex items-center mb-2">
                        {[...Array(t.rating)].map((_, index) => (
                          <StarIcon
                            key={index}
                            className="w-5 h-5 text-yellow-400 fill-current"
                          />
                        ))}
                      </div>
                      <p className="italic text-gray-700 dark:text-gray-300">
                        "{t.comment}"
                      </p>
                      <p className="mt-4 font-semibold text-gray-900 dark:text-gray-100">
                        — {t.name}
                      </p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>

            <section id="faq" data-aos="fade-up">
              <h2 className="text-3xl font-bold text-center mb-12 text-gray-900 dark:text-gray-100">
                Pertanyaan Umum
              </h2>
              <div className="space-y-4">
                {faqs.map((faq, i) => (
                  <Card
                    key={i}
                    className="bg-white dark:bg-gray-900 p-6 shadow-md border border-gray-200 dark:border-gray-800"
                  >
                    <CardContent className="p-0 flex items-start gap-4">
                      <InfoIcon className="w-6 h-6 text-blue-600 dark:text-blue-400 mt-1" />
                      <div>
                        <h4 className="font-semibold text-xl mb-1 text-gray-900 dark:text-gray-100">
                          {faq.q}
                        </h4>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          {faq.a}
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>

            <section
              className="relative text-center py-20 rounded-2xl overflow-hidden shadow-xl"
              data-aos="zoom-in"
            >
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: 'url(/images/ctaa.jpg)' }}
              >
                <div className="absolute inset-0 bg-black/70"></div>
              </div>

              <div className="relative z-10 text-white max-w-2xl mx-auto px-4">
                <h2 className="text-4xl font-bold mb-4">
                  Siap Tingkatkan Kemampuanmu?
                </h2>
                <p className="mb-8 text-blue-100">
                  Temukan kelas yang tepat dan mulailah perjalanan belajarmu hari ini.
                </p>
                <Link to="/register">
                  <Button className="bg-white text-blue-600 font-semibold px-10 py-5 text-xl hover:bg-gray-100 dark:bg-gray-200 dark:text-blue-800 dark:hover:bg-gray-300 transition-colors rounded-full shadow-lg">
                    Cari Kelas Sekarang 
                  </Button>
                </Link>
              </div>
            </section>
          </main>
        </div>

        <footer className="bg-white dark:bg-gray-900 py-12 border-t border-gray-200 dark:border-gray-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="col-span-1 md:col-span-2">
              <Link to="/" className="flex items-center gap-2 mb-4">
                <img src={Logo} alt="BCOT Logo" className="h-10 w-10 object-contain" />
                <span className="text-xl font-bold text-blue-600 dark:text-blue-400">
                  BCOT
                </span>
              </Link>
              <p className="text-gray-600 dark:text-gray-400 text-sm">
                Platform booking kelas online terbaik dengan tutor berkualitas
                dan jadwal fleksibel.
              </p>
              <div className="mt-4 flex gap-4">
                <a
                  href="#"
                  className="text-gray-500 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                >
                  <Facebook className="w-6 h-6" />
                </a>
                <a
                  href="#"
                  className="text-gray-500 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                >
                  <Instagram className="w-6 h-6" />
                </a>
                <a
                  href="#"
                  className="text-gray-500 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                >
                  <Twitter className="w-6 h-6" />
                </a>
              </div>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4 text-gray-900 dark:text-gray-100">
                Perusahaan
              </h4>
              <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                <li>
                  <a href="#keuntungan" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                    Tentang Kami
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                    Karir
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                    Kebijakan Privasi
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4 text-gray-900 dark:text-gray-100">
                Bantuan
              </h4>
              <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                <li>
                  <a href="#faq" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                    FAQ
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                    Hubungi Kami
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                    Dukungan
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="text-center text-sm text-gray-500 dark:text-gray-400 mt-8 border-t pt-8 border-gray-200 dark:border-gray-800">
            © 2025 BCOT Booking Class Online Terbaik - All rights reserved.
          </div>
        </footer>
      </div>

      <Dialog open={openModal} onOpenChange={setOpenModal}>
        <DialogContent className="sm:max-w-[425px]">
          {selectedClass && (
            <>
              <DialogHeader>
                <DialogTitle>{selectedClass.title}</DialogTitle>
                <DialogDescription>
                  {selectedClass.desc}
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <img
                  src={selectedClass.image}
                  alt={selectedClass.title}
                  className="w-full h-48 object-cover rounded-md"
                />
                <p className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                  Harga: {selectedClass.price}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Ikuti kelas dengan kurikulum yang sesuai, jadwal yang bisa kamu inginkan, dan juga dengan tutor yang sangat baik
                </p>
              </div>
              <Button asChild>
                <Link to="#">Daftar Kelas Ini</Link>
              </Button>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Home;