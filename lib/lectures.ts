export type Lecture = {
  id: string
  title: string
  description: string
  slides: string[]
  createdAt: string
}

export const mockLectures: Lecture[] = [
  {
    id: 'lecture-1',
    title: 'Giới thiệu khóa học',
    description: 'Tổng quan về nội dung, mục tiêu và cách học trong khóa học hôm nay.',
    slides: ['/slides/slide1.svg', '/slides/slide2.svg', '/slides/slide3.svg'],
    createdAt: '2026-05-27',
  },
  {
    id: 'lecture-2',
    title: 'Bài học thực hành',
    description: 'Thực hành từng bước với ví dụ và bài tập nhỏ cho học sinh.',
    slides: ['/slides/slide2.svg', '/slides/slide3.svg', '/slides/slide1.svg'],
    createdAt: '2026-05-27',
  },
  {
    id: 'lecture-3',
    title: 'Tổng kết và câu hỏi',
    description: 'Tóm tắt lại nội dung bài học và đặt câu hỏi thảo luận cho học sinh.',
    slides: ['/slides/slide3.svg', '/slides/slide1.svg', '/slides/slide2.svg'],
    createdAt: '2026-05-27',
  },
]
