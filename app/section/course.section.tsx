"use client";

import { useId, useRef, useState } from "react";
import type { Swiper as SwiperInstance } from "swiper";
import { Swiper, SwiperSlide } from "swiper/react";
import { MdNavigateBefore, MdNavigateNext } from "react-icons/md";

import "swiper/css";

const courses = [
  {
    "id": 1,
    "title": "SHOW & TELL 1",
    "level": "Khóa Mầm Non 1",
    "age": "3 – 4 tuổi",
    "sessions": "36 buổi",
    "months": "4,5 tháng",
    "duration": "90 phút/buổi",
    "book": "Show and Tell 1 Student Book (2nd Edition)",
    "content": [
      "Từ vựng: Gia đình, lớp học, cơ thể, xe cộ, đồ chơi, thú cưng, đồ ăn.",
      "Cấu trúc: Who's he/she? He's my dad. What's this? It's a crayon. How many eyes? I have 2 eyes."
    ],
    "topics": "Family, Classroom, Body, Vehicles, Outside, Toys, Pets, Actions, Snacks.",
    "outcomes": [
      "Phản xạ nghe - nói tự nhiên qua Big Questions.",
      "Phát triển 4 kỹ năng thế kỷ 21 (Tư duy, Giao tiếp, Sáng tạo, Hợp tác)."
    ],
    "image": "/course-covers/course-01.png"
  },
  {
    "id": 2,
    "title": "SHOW & TELL 2",
    "level": "Khóa Mầm Non 2",
    "age": "4 – 5 tuổi",
    "sessions": "36 buổi",
    "months": "4,5 tháng",
    "duration": "90 phút/buổi",
    "book": "Show and Tell 2 Student Book (2nd Edition)",
    "content": [
      "Từ vựng: Màu sắc, công viên, cảm xúc, thời tiết, nhà cửa, vườn, trang phục, giác quan.",
      "Cấu trúc: It's a blue pen. I can/can't climb. Can you kick? What's the weather like? Prepositions."
    ],
    "topics": "Pictures, Park, Feelings, Weather, House, Garden, Farm animals, Clothes, Senses.",
    "outcomes": [
      "Giao tiếp tự tin bằng câu ghép đơn giản về đời sống, cảm xúc.",
      "Nền tảng vững chắc cho Phonics & Tiền tiểu học."
    ],
    "image": "course-covers/course-02.png"
  },
  {
    "id": 3,
    "title": "OXFORD PHONICS WORLD 1",
    "level": "Khóa Phonics",
    "age": "4 – 6 tuổi",
    "sessions": "32 buổi",
    "months": "4 tháng",
    "duration": "90 phút/buổi",
    "book": "Oxford Phonics World 1 (The Alphabet)",
    "content": [
      "Phonics: 26 chữ cái (Aa-Zz) & 100+ từ vựng minh họa (apple, bear, cat...).",
      "Sight words: 30 từ nhận diện nhanh (an, a, it, is, I, see, have, want, this, my...)."
    ],
    "topics": "26 Alphabet Letters Aa – Zz, Letter Sounds & First Reading Words.",
    "outcomes": [
      "Thành thạo 26 âm chữ cái (Letter Sounds /a/, /b/...), tập tô & viết nét chữ.",
      "Đánh vần đọc từ ngắn và Sight Words cơ bản."
    ],
    "image": "/course-covers/course-03.png"
  },
  {
    "id": 4,
    "title": "KID'S BOX STARTER",
    "level": "Khóa 1",
    "age": "5 – 6 tuổi | Khởi động",
    "sessions": "40 buổi",
    "months": "5 tháng",
    "duration": "90 phút/buổi",
    "book": "Kid's Box Starter Class Book (New Generation)",
    "content": [
      "Từ vựng: Số 1–6, màu sắc, đồ học tập, đồ chơi, gia đình, cơ thể, con vật, đồ ăn.",
      "Cấu trúc: What's your name?, How old are you?, What's this?, Prepositions, I can/can't."
    ],
    "topics": "Hello!, My class, My colours, My toys, My house, My body, My animals, My food.",
    "outcomes": [
      "Phát âm chuẩn âm phôn-ních cơ bản (/m/, /b/, /c/...).",
      "Giao tiếp đơn giản về bản thân, nền tảng Pre A1 Starters."
    ],
    "image": "/course-covers/course-04.png"
  },
  {
    "id": 5,
    "title": "KID'S BOX 1",
    "level": "Khóa 2",
    "age": "6 – 7 tuổi | Starters L1",
    "sessions": "72 buổi",
    "months": "9 tháng",
    "duration": "90 phút/buổi",
    "book": "Kid's Box 1 Pupil's Book (New Generation)",
    "content": [
      "Từ vựng: Số 1–10, lớp học, đồ chơi, gia đình, thú cưng, khuôn mặt, động vật, trang phục.",
      "Cấu trúc: Who's that?, Have got, Can/Can't, Present Continuous, Prepositions."
    ],
    "topics": "Hello!, My school, Favourite toys, My family, Our pets, My face, Wild animals, My clothes...",
    "outcomes": [
      "Hoàn thành 50% lộ trình Cambridge Pre A1 Starters.",
      "Nhận biết từ vựng YLE Starters, phản xạ giao tiếp."
    ],
    "image": "/course-covers/course-05.png"
  },
  {
    "id": 6,
    "title": "KID'S BOX 2",
    "level": "Khóa 3",
    "age": "7 – 8 tuổi | Starters L2",
    "sessions": "72 buổi",
    "months": "9 tháng",
    "duration": "90 phút/buổi",
    "book": "Kid's Box 2 Pupil's Book (New Generation)",
    "content": [
      "Từ vựng: Bảng chữ cái, số 11–20, nội thất, gia đình, món ăn, nông trại, địa điểm, sở thích.",
      "Cấu trúc: There is/are, Possessive pronouns (mine, yours...), Present Continuous."
    ],
    "topics": "Hello again!, Back to school, Play time!, At home, Meet my family, Dinner time, At the farm...",
    "outcomes": [
      "Đạt chuẩn chứng chỉ quốc tế Cambridge Pre A1 Starters.",
      "Đọc - viết câu ngắn, miêu tả tranh vị trí đồ vật chính xác."
    ],
    "image": "/course-covers/course-06.png"
  },
  {
    "id": 7,
    "title": "KID'S BOX 3",
    "level": "Khóa 4",
    "age": "8 – 9 tuổi | Movers L1",
    "sessions": "59 buổi",
    "months": "8 tháng",
    "duration": "90 phút/buổi",
    "book": "Kid's Box 3 Pupil's Book (New Generation)",
    "content": [
      "Từ vựng: Số 21–100, họ hàng, ngoại hình, địa điểm, bệnh tật, thiên nhiên, động vật, thời tiết.",
      "Cấu trúc: Adverbs (always, never...), Must/Mustn't, Should/Shouldn't, Comparatives."
    ],
    "topics": "Family matters, Home sweet home, A day in the life, In the city, Fit and well, Countryside...",
    "outcomes": [
      "Hoàn thành 50% lộ trình Cambridge A1 Movers.",
      "Miêu tả thói quen, lịch trình, chỉ đường, hỏi thăm sức khỏe."
    ],
    "image": "/course-covers/course-07.png"
  },
  {
    "id": 8,
    "title": "KID'S BOX 4",
    "level": "Khóa 5",
    "age": "9 – 10 tuổi | Movers L2",
    "sessions": "59 buổi",
    "months": "8 tháng",
    "duration": "90 phút/buổi",
    "book": "Kid's Box 4 Pupil's Book (New Generation)",
    "content": [
      "Từ vựng: Tính từ trạng thái, thể thao, khám bệnh, câu lạc bộ, thám hiểm, công nghệ, sở thú.",
      "Cấu trúc: Relative clauses (who, where), Adverbs (-ly), Past simple, Superlatives."
    ],
    "topics": "Hello there!, Back to school, Good sports, Health matters, After school club, Technology...",
    "outcomes": [
      "Đạt chuẩn năng lực thi chứng chỉ Cambridge A1 Movers.",
      "Kể chuyện theo tranh, đọc hiểu & viết câu hoàn chỉnh."
    ],
    "image": "/course-covers/course-08.png"
  },
  {
    "id": 9,
    "title": "KID'S BOX 5",
    "level": "Khóa 6",
    "age": "10 – 11 tuổi | Flyers L1",
    "sessions": "59 buổi",
    "months": "8 tháng",
    "duration": "90 phút/buổi",
    "book": "Kid's Box 5 Pupil's Book (New Generation)",
    "content": [
      "Từ vựng: Môn học, TV, nghề nghiệp, địa điểm, thiên tai, chất liệu, giác quan, thiên nhiên.",
      "Cấu trúc: Asking time, Future 'be going to', Past Continuous vs Simple, Passive voice."
    ],
    "topics": "Welcome to blog, Time for television, People at work, City life, Disaster!, Material things...",
    "outcomes": [
      "Hoàn thành 50% lộ trình Cambridge A2 Flyers.",
      "Tư duy phản biện, kỹ năng làm việc nhóm & thuyết trình."
    ],
    "image": "/course-covers/course-09.png"
  },
  {
    "id": 10,
    "title": "KID'S BOX 6",
    "level": "Khóa 7",
    "age": "11 – 12 tuổi | Flyers L2",
    "sessions": "59 buổi",
    "months": "8 tháng",
    "duration": "90 phút/buổi",
    "book": "Kid's Box 6 Pupil's Book (New Generation)",
    "content": [
      "Từ vựng: Công nghệ thông minh, truyện cổ tích, vũ trụ, dã ngoại, ẩm thực, sinh vật biển, thời trang.",
      "Cấu trúc: Predictions with 'will', Indefinite pronouns, Present Perfect, Conditionals."
    ],
    "topics": "Smart technology, Beastly tales, Tomorrow's world, Great outdoors, Under the sea...",
    "outcomes": [
      "Đạt chuẩn năng lực thi chứng chỉ Cambridge A2 Flyers.",
      "Thành thạo 4 kỹ năng Nghe - Nói - Đọc - Viết, tự tin vào THCS."
    ],
    "image": "/course-covers/course-10.png"
  }
];

type Course = (typeof courses)[number];

const navigationButton =
  "grid h-11 w-11 shrink-0 place-items-center rounded-full border border-[#142249]/20 bg-white text-[#142249] transition-colors hover:border-[#142249] hover:bg-[#142249] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#142249]";

export default function CourseSection() {
  const slider = useRef<SwiperInstance | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement | null>(null);
  const headingId = useId();
  const dialogTitleId = useId();
  const [selected, setSelected] = useState<Course | null>(null);

  return (
    <section id="courses" aria-labelledby={headingId} className="bg-white py-10 md:py-16">
      <div className="container mx-auto min-w-0 px-4">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4 md:mb-9">
          <div className="max-w-2xl text-center sm:text-left">
            <span
              className="
              text-[11px]
              font-bold
              uppercase
              tracking-[0.14em]
              text-[#F26922]
            mb-2
              md:text-[12px]
            "
            >
              Các Chương Trình Học
            </span>
            <h2 id={headingId} className="text-3xl font-bold leading-tight text-[#142249] md:text-4xl">
              Chương trình tiếng Anh <span className="text-[#F26922] sm:block">cho trẻ 3-12 tuổi</span>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#59647A] md:text-base">
              Lộ trình tại Edu Việt English từ làm quen tiếng Anh, học âm chữ cái
              đến Cambridge Starters, Movers và Flyers.
            </p>
          </div>
          <div className="flex w-full sm:w-[200px] justify-center gap-2 sm:justify-end">
            <button
              type="button"
              aria-label="Khóa học trước"
              className={navigationButton}
              onClick={() => slider.current?.slidePrev()}
            >
              <MdNavigateBefore aria-hidden="true" size={26} />
            </button>
            <button
              type="button"
              aria-label="Khóa học tiếp theo"
              className={navigationButton}
              onClick={() => slider.current?.slideNext()}
            >
              <MdNavigateNext aria-hidden="true" size={26} />
            </button>
          </div>
        </div>

        <Swiper
          onSwiper={(instance) => { slider.current = instance; }}
          loop
          slidesPerView={1}
          spaceBetween={16}
          breakpoints={{
            640: { slidesPerView: 2, spaceBetween: 18 },
            1024: { slidesPerView: 3, spaceBetween: 22 },
            1280: { slidesPerView: 4, spaceBetween: 24 },
          }}
          className="w-full [&_.swiper-slide]:!h-auto"
        >
          {courses.map((course) => (
            <SwiperSlide key={course.id}>
              <article className="flex h-full min-w-0 flex-col overflow-hidden rounded-[20px] border border-[#142249]/10 bg-white">
                <img
                  src={course.image}
                  alt=""
                  loading="lazy"
                  className="aspect-[16/10] w-full bg-[#F4F5F8] object-fill"
                />
                <div className="flex flex-1 flex-col p-5">
                  <p className="text-sm font-semibold text-[#B84611]">{course.age}</p>
                  <h3 className="mt-1 text-xl font-bold text-[#142249]">{course.title}</h3>
                  <p className="mt-2 text-sm text-[#59647A]">{course.sessions} · {course.months}</p>
                  <button
                    type="button"
                    aria-haspopup="dialog"
                    aria-label={`Xem chương trình ${course.title}`}
                    className="mt-auto self-start pt-4 text-sm font-bold text-[#B84611] hover:underline"
                    onClick={(event) => {
                      opener.current = event.currentTarget;
                      setSelected(course);
                      dialog.current?.showModal();
                    }}
                  >
                    Xem chương trình <span aria-hidden="true">→</span>
                  </button>
                </div>
              </article>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      <dialog
        ref={dialog}
        aria-labelledby={dialogTitleId}
        className="fixed inset-0 m-auto max-h-[85vh] w-[calc(100%_-_2rem)] max-w-2xl overflow-y-auto rounded-[20px] bg-white p-0 text-[#142249] shadow-xl backdrop:bg-[#142249]/60"
        onClose={() => {
          setSelected(null);
          opener.current?.focus({ preventScroll: true });
        }}
      >
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-[#142249]/10 bg-white p-5 md:px-7">
          <div>
            <p className="text-sm font-semibold text-[#B84611]">{selected?.level}</p>
            <h3 id={dialogTitleId} className="text-2xl font-bold">{selected?.title}</h3>
          </div>
          <button
            type="button"
            className={navigationButton}
            aria-label="Đóng chi tiết khóa học"
            onClick={() => dialog.current?.close()}
          >
            <span aria-hidden="true" className="text-2xl">×</span>
          </button>
        </div>

        {selected && (
          <div className="space-y-5 p-5 text-sm leading-relaxed md:px-7">
            <p className="rounded-xl bg-[#F4F5F8] px-4 py-3 font-semibold">
              {selected.age} · {selected.sessions} · {selected.months} · {selected.duration}
            </p>
            <div>
              <h4 className="font-bold">Giáo trình</h4>
              <p className="text-[#59647A]">{selected.book}</p>
            </div>
            <div>
              <h4 className="font-bold">Từ vựng và ngữ pháp trọng tâm</h4>
              <ul className="list-disc space-y-1 pl-5 text-[#59647A]">
                {selected.content.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </div>
            <div>
              <h4 className="font-bold">Chủ đề chính</h4>
              <p className="text-[#59647A]">{selected.topics}</p>
            </div>
            <div>
              <h4 className="font-bold">Đầu ra dự kiến</h4>
              <ul className="list-disc space-y-1 pl-5 text-[#59647A]">
                {selected.outcomes.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </div>
            <a
              href="#consult"
              onClick={() => dialog.current?.close()}
              className="inline-flex rounded-full bg-[#A9400F] px-5 py-3 font-bold text-white hover:bg-[#142249]"
            >
              Đăng ký tư vấn
            </a>
          </div>
        )}
      </dialog>
    </section>
  );
}