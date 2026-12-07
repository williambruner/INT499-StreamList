/**
 * Adapter for the exact course-provided data.js (stored unchanged in courseData.js).
 * The first four catalog entries are subscription plans; the remaining four
 * are EZTech merchandise. This categorization is based on the item names in
 * the assignment and source file, not on an invented data field.
 *
 * The course `amount` values are preserved in the original data. They are
 * not treated as cart quantities because the course file does not define
 * their meaning. Each Add click starts with quantity 1.
 */
import courseList from './courseData.js';

export const catalog = courseList.map(item => ({
  id: String(item.id),
  name: item.service,
  description: item.serviceInfo,
  price: item.price,
  image: item.img,
  type: item.id >= 1 && item.id <= 4 ? 'subscription' : 'accessory',
  courseAmount: item.amount,
}));
